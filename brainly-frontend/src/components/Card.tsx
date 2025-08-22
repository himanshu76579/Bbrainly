import { ShareIcon } from "./icons/ShareIcon";

interface CardProps {
  title: string;
  link: string;
  type: "twitter" | "youtube";
}

function normalizeYouTubeLink(link: string): string {
  let videoId = "";

  // Extract YouTube video ID
  if (link.includes("youtu.be/")) {
    videoId = link.split("youtu.be/")[1].split("?")[0];
  } else if (link.includes("youtube.com/watch?v=")) {
    videoId = link.split("v=")[1].split("&")[0];
  } else if (link.includes("youtube.com/embed/")) {
    videoId = link.split("embed/")[1].split("?")[0];
  }

  // Return embed URL only if video ID is valid
  if (videoId.length === 11) {
    return `https://www.youtube.com/embed/${videoId}`;
  }

  return ""; // fallback if invalid
}

function normalizeTwitterLink(link: string): string {
  return link.replace("x.com", "twitter.com");
}

export function CardComponent({ title, link, type }: CardProps) {
  const youtubeEmbedUrl = type === "youtube" ? normalizeYouTubeLink(link) : "";
  const twitterLink = type === "twitter" ? normalizeTwitterLink(link) : "";

  return (
    <div>
      <div className="p-4 bg-white rounded-md border-gray-200 max-w-72 border">
        <div className="flex justify-between">
          <div className="flex items-center text-md">
            <div className="text-gray-500 pr-2">
              <ShareIcon size={"md"} />
            </div>
            {title}
          </div>
          <div className="flex items-center">
            <div className="pr-2 text-gray-500">
              <a href={link} target="_blank" rel="noopener noreferrer">
                <ShareIcon size={"md"} />
              </a>
            </div>
            <div className="text-gray-500">
              <ShareIcon size={"md"} />
            </div>
          </div>
        </div>

        <div className="pt-4">
          {type === "youtube" && youtubeEmbedUrl ? (
            <iframe
              className="w-60"
              src={youtubeEmbedUrl}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          ) : type === "youtube" ? (
            <p className="text-red-500 text-sm mt-2">Invalid YouTube link</p>
          ) : null}

          {type === "twitter" && (
            <>
              <blockquote className="twitter-tweet">
                <a href={twitterLink}></a>
              </blockquote>
              <script async src="https://platform.twitter.com/widgets.js"></script>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
