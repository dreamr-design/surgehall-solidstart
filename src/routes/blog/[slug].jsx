import { Meta, Title } from '@solidjs/meta';
import { useParams } from '@solidjs/router';
import { getPost } from '~/lib/posts';

export default function Post() {
  const params = useParams();
  const post = getPost(params.slug);
  return (
    <>
      <Title>{post.title}</Title>
      <Meta name="description" content={post.description} />
<main id="main">
    <article class="post">
      <header class="page-hero post-head dark">
        <span class="reg reg--tr" aria-hidden="true">+</span>
        <div class="wrap">
          <p class="kicker">The Zone Report</p>
          <h1>{post.title}</h1>
          <p class="post-meta"><span>From the Surgehall coaches</span><span>{post.date}</span></p>
        </div>
      </header>
      <div class="zonebar"></div>

      <div class="wrap post-wrap">
        <figure class="post-lead">
          <img src={post.cover} alt={post.alt} width="800" height="500" />
        </figure>

        <div class="post-body" innerHTML={post.content} />

        <a class="post-back" href="/blog/"><span class="arr" aria-hidden="true">&larr;</span> Back to The Zone Report</a>
      </div>
    </article>
  </main>
    </>
  );
}
