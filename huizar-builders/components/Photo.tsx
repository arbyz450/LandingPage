import Media, { type MediaProps } from "./media/Media";
import { hasMedia, hasPhoto, resolveMedia } from "@/lib/media";

/**
 * Compatibility wrapper over <Media> (components/media/Media.tsx), kept so
 * existing pages compile while they migrate. New code should use Media.
 *
 * A photograph or film is shown only when the file exists AND it has a
 * written description, so nothing goes live without honest alt text.
 */
export { hasPhoto, hasMedia };

type Props = Omit<MediaProps, "tag"> & {
  /**
   * The in-box label. By default stock media is always tagged
   * "(Representative image)" and drawings are left untagged (older sections
   * caption drawings themselves). Pass true to tag drawings too, false for none.
   */
  tag?: boolean;
};

export default function Photo({ tag, ...props }: Props) {
  const media = resolveMedia(props, { film: props.film });
  const stock = media.kind !== "drawing" && media.stock;
  return <Media {...props} tag={tag ?? stock} />;
}
