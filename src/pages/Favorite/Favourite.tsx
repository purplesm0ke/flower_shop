import { Spinner } from "../../components/ui/spinner.tsx";
import { useGetFavourite } from "../../utils/api/hooks/useGetFavourite.ts";

export const Favourite = () => {
  const { data, isPending } = useGetFavourite();

  if (isPending) {
    return (
      <div className='flex h-[100vh] items-center justify-center'>
        <Spinner />
      </div>
    );
  }
  return <div>222 {data.name}</div>;
};
