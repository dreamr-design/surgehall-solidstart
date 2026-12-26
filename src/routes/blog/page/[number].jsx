import { Meta, Title } from '@solidjs/meta';
import { useParams } from '@solidjs/router';
import PostList from '~/components/PostList';
import { listPage } from '~/lib/posts';

export default function BlogPage() {
  const params = useParams();
  return (
    <>
      <Title>{"The Zone Report: training notes from Surgehall Athletic Club"}</Title>
      <Meta name="description" content={"Notes from the Surgehall coaches on heart-rate training, strength blocks, Ride playlists, mobility and the first month on the floor."} />
      <PostList {...listPage(Number(params.number))} />
    </>
  );
}
