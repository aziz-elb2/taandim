import Skeleton from "@mui/material/Skeleton";

const HomeSkeleton = () => {
    return (
      <>
        <Skeleton variant="rounded" className="w-full h-44 mt-2" />
        <Skeleton variant="rounded" className="w-full h-44 mt-2" />
        <Skeleton variant="rounded" className="w-full h-44 mt-2" />
      </>
    );
  };


  export default HomeSkeleton;