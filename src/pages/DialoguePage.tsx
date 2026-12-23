import { FormEvent, useMemo, useState } from 'react';
import { Icon } from '../components/Icon';
import { DialogueCategory, DialogueQuestion } from '../types';

interface DialoguePageProps {
  posts: DialogueQuestion[];
  onAddPost: (payload: { type: 'teacher_qa' | 'peer_share'; category: DialogueCategory; content: string }) => void;
  onToggleHelpful: (postId: string) => void;
  onToast: (msg: string) => void;
}

const FILTER_CATS: ('all' | '報告引用' | '思考依賴' | '工具技巧' | '程式與數據')[] = [
  'all',
  '報告引用',
  '思考依賴',
  '工具技巧',
  '程式與數據',
];

export function DialoguePage({ posts, onAddPost, onToggleHelpful, onToast }: DialoguePageProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [postType, setPostType] = useState<'teacher_qa' | 'peer_share'>('teacher_qa');
  const [postCat, setPostCat] = useState<DialogueCategory>('報告引用');
  const [postContent, setPostContent] = useState('');
  const [search, setSearch] = useState('');
  const [qaFilter, setQaFilter] = useState<(typeof FILTER_CATS)[number]>('all');
  const [peerFilter, setPeerFilter] = useState<(typeof FILTER_CATS)[number]>('all');

  const query = search.trim().toLowerCase();

  const answeredPosts = useMemo(() => {
    return posts
      .filter((p) => p.type === 'teacher_qa' && p.status === 'answered')
      .filter((p) => (qaFilter === 'all' ? true : p.category === qaFilter))
      .filter((p) =>
        query
          ? `${p.content} ${p.replyContent || ''} ${p.category} ${p.author}`.toLowerCase().includes(query)
          : true
      );
  }, [posts, qaFilter, query]);

  const peerPosts = useMemo(() => {
    return posts
      .filter((p) => p.type === 'peer_share')
      .filter((p) => (peerFilter === 'all' ? true : p.category === peerFilter))
      .filter((p) => (query ? `${p.content} ${p.category} ${p.author}`.toLowerCase().includes(query) : true));
  }, [posts, peerFilter, query]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!postContent.trim()) return;
    onAddPost({ type: postType, category: postCat, content: postContent.trim() });
    setPostContent('');
    setFormOpen(false);
    onToast(
      postType === 'teacher_qa' ? '匿名提問已送出，同步至教師待回覆清單' : '已發布同學經驗分享！'
    );
  };

  return (
    <>
      <header className="sticky top-0 z-20 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant/30 px-page-margin py-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-md bg-lavender-soft flex items-center justify-center text-light-primary border border-light-outline-variant/40 shrink-0">
            <Icon name="forum" className="text-headline-md" />
          </div>
          <div className="flex flex-col min-w-0">
            <h1 className="font-headline text-title-lg text-light-on-surface leading-tight truncate">師生對話平台</h1>
            <p className="font-body text-body-sm text-light-on-surface-variant truncate">安心匿名發問 · 同學經驗交流</p>
          </div>
        </div>
      </header>

      <main className="flex-1 px-page-margin pt-5 flex flex-col gap-5">
        {/* Safe Anonymous Asking Card */}
        <section aria-labelledby="ask-heading">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3.5 shadow-sm">
            <header className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <h2 id="ask-heading" className="font-title text-title-md text-light-on-surface">
                  安心匿名發問
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  不顯示姓名與學號，所有提問與分享皆全程匿名保護。
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFormOpen((v) => !v)}
                className="shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                <Icon name="add_comment" className="text-title-md" />
                <span>匿名發問</span>
              </button>
            </header>

            {formOpen && (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3 pt-3 border-t border-light-outline-variant/40">
                <div className="flex flex-col gap-1">
                  <label htmlFor="post-type" className="font-label text-label-md text-light-on-surface">
                    發表類型
                  </label>
                  <select
                    id="post-type"
                    value={postType}
                    onChange={(e) => setPostType(e.target.value as 'teacher_qa' | 'peer_share')}
                    className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-sm text-light-on-surface focus:border-light-primary focus:outline-none"
                  >
                    <option value="teacher_qa">向教師提問（將顯示於教師回覆專區）</option>
                    <option value="peer_share">同學經驗分享（將顯示於經驗分享區）</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="post-cat" className="font-label text-label-md text-light-on-surface">
                    選擇討論主題
                  </label>
                  <select
                    id="post-cat"
                    value={postCat}
                    onChange={(e) => setPostCat(e.target.value as DialogueCategory)}
                    className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-sm text-light-on-surface focus:border-light-primary focus:outline-none"
                  >
                    <option value="報告引用">報告引用與學術倫理</option>
                    <option value="思考依賴">AI 依賴與自主思考</option>
                    <option value="工具技巧">提問技巧與資料查證</option>
                    <option value="程式與數據">程式除錯與數據分析</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="post-content" className="font-label text-label-md text-light-on-surface">
                    寫下你的困惑或經驗
                  </label>
                  <textarea
                    id="post-content"
                    rows={3}
                    value={postContent}
                    onChange={(e) => setPostContent(e.target.value)}
                    placeholder="放心描述你遇到的狀況，例如：使用 AI 翻譯段落時該怎麼附上聲明？"
                    className="w-full rounded-sm border border-light-outline-variant bg-light-surface-container-low px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setFormOpen(false)}
                    className="px-4 py-2 rounded-full bg-lavender-soft text-light-primary font-label text-label-md hover:bg-lavender-tint cursor-pointer"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container cursor-pointer"
                  >
                    送出匿名貼文
                  </button>
                </div>
              </form>
            )}
          </article>
        </section>

        {/* Search */}
        <div className="relative">
          <Icon
            name="search"
            className="text-title-lg text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜尋匿名提問、教師回覆或經驗分享..."
            aria-label="搜尋對話內容"
            className="w-full rounded-full border border-light-outline-variant/70 bg-light-surface-container-lowest pl-10 pr-4 py-2.5 font-body text-body-sm text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
          />
        </div>

        {/* Teacher Replies Section */}
        <section aria-labelledby="teacher-replies-heading" className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Icon name="verified_user" className="text-title-lg text-light-primary" />
              <h2 id="teacher-replies-heading" className="font-headline text-title-lg text-light-on-surface">
                教師回覆專區
              </h2>
            </div>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              {answeredPosts.length} 則解答
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {FILTER_CATS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setQaFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  qaFilter === cat
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-on-surface-variant hover:bg-lavender-soft'
                }`}
              >
                {cat === 'all' ? '全部' : cat}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {answeredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3 shadow-sm"
              >
                <header className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md">
                      {post.category}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">{post.author}</span>
                  </div>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {post.timeAgo}
                  </span>
                </header>

                <p className="font-body text-body-md text-light-on-surface text-pretty">{post.content}</p>

                <div className="bg-light-surface-container-low border border-light-outline-variant/40 rounded-sm p-3.5 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <Icon name="verified_user" className="text-title-md text-light-primary" />
                      <span className="font-label text-label-md text-light-primary">{post.replyAuthor}</span>
                    </div>
                    <span className="font-label text-label-sm text-success">教師回覆</span>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                    {post.replyContent}
                  </p>
                </div>

                <footer className="flex items-center justify-between pt-1">
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {post.helpfulCount} 位同學覺得有幫助
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleHelpful(post.id)}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full font-label text-label-sm transition-colors cursor-pointer ${
                      post.likedByMe
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-lavender-soft text-light-primary hover:bg-lavender-tint'
                    }`}
                  >
                    <Icon name="thumb_up" className="text-label-md" filled={post.likedByMe} />
                    <span>有幫助</span>
                  </button>
                </footer>
              </article>
            ))}

            {answeredPosts.length === 0 && (
              <p className="text-center font-body text-body-sm text-light-on-surface-variant py-6">
                目前沒有符合條件的教師回覆。
              </p>
            )}
          </div>
        </section>

        {/* Peer Sharing Section */}
        <section aria-labelledby="peer-heading" className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Icon name="diversity_3" className="text-title-lg text-light-primary" />
              <h2 id="peer-heading" className="font-headline text-title-lg text-light-on-surface">
                同學經驗分享
              </h2>
            </div>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              {peerPosts.length} 則心得
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {FILTER_CATS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setPeerFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  peerFilter === cat
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant/60 text-light-on-surface-variant hover:bg-lavender-soft'
                }`}
              >
                {cat === 'all' ? '全部' : cat}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {peerPosts.map((post) => (
              <article
                key={post.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-5 flex flex-col gap-3 shadow-sm"
              >
                <header className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-lavender-soft text-light-primary font-label text-label-md">
                      {post.category}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">{post.author}</span>
                  </div>
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {post.timeAgo}
                  </span>
                </header>
                <p className="font-body text-body-md text-light-on-surface text-pretty">{post.content}</p>
                <footer className="flex items-center justify-between pt-1">
                  <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {post.helpfulCount} 位同學覺得有幫助
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleHelpful(post.id)}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full font-label text-label-sm transition-colors cursor-pointer ${
                      post.likedByMe
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-lavender-soft text-light-primary hover:bg-lavender-tint'
                    }`}
                  >
                    <Icon name="thumb_up" className="text-label-md" filled={post.likedByMe} />
                    <span>有幫助</span>
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
