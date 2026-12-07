// Reddit-side operations the publication logic needs. UNVERIFIED against a live install (see reddit/DEVELOPMENT.md).
import ui from '../../src/ui.json';

const titleCase = s => s.toLowerCase().replace(/\b[a-z]/g, c => c.toUpperCase());

// Player-facing description of a day's challenge, from the same ui.json copy the game shows. Returns null for an unknown id.
export function describeChallenge(definition) {
  const c = ui.ot.challenges[definition.id];
  if (!c) return null;
  const secs = Math.round(definition.roundTicks / 60);
  const rounds = `3 rounds of ${secs} seconds`;
  return { name: titleCase(c.name), objective: c.objective, rule: c.rule, rounds, text: `${c.objective} ${c.rule}\n\n${rounds}.` };
}

const commentFor = (d, date) => `**${d.name}** (${date})\n\n${d.objective}\n\n${d.rule}\n\n${d.rounds[0].toUpperCase()}${d.rounds.slice(1)}. The board resets at 00:00 UTC.`;

export function devvitPlatform({ reddit, subredditName }) {
  return {
    async createPost({ title, marker, date, definition }) {
      const d = describeChallenge(definition);
      const post = await reddit.submitCustomPost({
        subredditName, title: d ? `Graveyard Shift Overtime ${date}: ${d.name}` : title, entry: 'default',
        ...(d ? { textFallback: { text: d.text } } : {}),
        postData: { marker, date, definitionId: definition.id, hash: definition.hash },      // durable marker: lets a retry find this post (postData is limited to 2 KB)
      });
      if (d) {
        try {                                                                                  // best effort: the post exists either way, so a comment failure must not fail publication
          const comment = await reddit.submitComment({ id: post.id, text: commentFor(d, date), runAs: 'APP' });
          await comment.distinguish(true);
        } catch (e) { console.warn('challenge comment failed', e); }
      }
      return post.id;
    },
    async postShare({ postId, text }) { await reddit.submitComment({ id: postId, text, runAs: 'APP' }); },
    async postStats(postId) { const p = await reddit.getPostById(postId); return { score: Math.max(0, p.score | 0), comments: Math.max(0, p.numberOfComments | 0) }; },
    async setFlair({ username, text }) { await reddit.setUserFlair({ subredditName, username, text }); },
    async avatarUrl(username) { return (await reddit.getSnoovatarUrl(username)) || null; },
    // Recent posts by the app account, newest first. A marker match means "already created".
    async findPostByMarker(marker) {
      const listing = await reddit.getNewPosts({ subredditName, limit: 50 });
      for (const p of await listing.all()) {
        const data = await p.getPostData?.();
        if (data?.marker === marker) return p.id;
      }
      return null;
    },
  };
}
