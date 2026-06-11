export const PictureGrid = ({ images }: { images: string[] }) => {
  return (
    <div className="grid grid-cols-3 gap-px lg:gap-0.5">
      {images.map((image, index) => (
        <div key={index} className="aspect-square overflow-hidden">
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-105"
          />
        </div>
      ))}
    </div>
  );
};

{
  /*
    import { motion } from "motion/react";
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.04,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  show: {
    opacity: 1,
    y: 0,
  },
};
export const PictureGrid = ({ images }: { images: string[] }) => {
  return (
    <motion.div
      className="grid grid-cols-3 gap-px lg:gap-0.5"
      initial="hidden"
      animate="show"
      variants={container}
    >
      {images.map((image, index) => (
        <motion.div
          key={index}
          variants={item}
          transition={{
            duration: 0.2,
          }}
          className="aspect-square overflow-hidden"
        >
          <motion.img
            layoutId={`image-${index}`}
            src={image}
            alt=""
            className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-105"
          />
        </motion.div>
      ))}
    </motion.div>
  );
};

    */
}
