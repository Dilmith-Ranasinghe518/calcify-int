// Loaded on demand by MotionProvider, so framer-motion's animation engine is
// not part of the first JavaScript every page downloads. domMax (rather than
// domAnimation) because the nav hover pill and dashboard rows use layout
// animations.
import { domMax } from "framer-motion";

export default domMax;
