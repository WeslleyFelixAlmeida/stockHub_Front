import { VscLoading } from "react-icons/vsc";
type LoadingProps = {
  height?: string;
  width?: string;
  size?: string;
};

const Loading = (props: LoadingProps) => {
  const height = props.height || "h-dvh";
  const width = props.width || "w-full";
  const size = props.size || "text-9xl";
  return (
    <div
      className={`${height} ${width} ${size}
        text-blue-700 bg-transparent flex items-center justify-center m-auto`}
    >
      <VscLoading className="animate-spin" />
    </div>
  );
};

export default Loading;
