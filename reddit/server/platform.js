// Reddit-side operations the publication logic needs. UNVERIFIED against a live install (see reddit/README.md).
export function devvitPlatform({ reddit, subredditName }) {
  return {
    async createPost({ title, marker, date, definition }) {
      const post = await reddit.submitCustomPost({
        subredditName, title, entry: 'default',
        postData: { marker, date, definitionId: definition.id, hash: definition.hash },      // durable marker: lets a retry find this post (postData is limited to 2 KB)
      });
      return post.id;
    },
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
