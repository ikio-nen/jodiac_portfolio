/**
 * The Annnimate pack ships plain JSX with no type declarations, so TypeScript
 * infers narrow prop types from each component's defaults. These re-exports
 * widen them to `any` at a single boundary instead of casting at every call site.
 */

import AccordionBase from "../annnimate/accordion/accordion";
import AsciiOverlayBase from "../annnimate/ascii-overlay/ascii-overlay";
import CurtainSliderBase from "../annnimate/curtain-slider/curtain-slider";
import DiagonalGalleryBase from "../annnimate/diagonal-gallery/diagonal-gallery";
import DualScrambleBase from "../annnimate/dual-scramble/dual-scramble";
import EchoHeadlineBase from "../annnimate/echo-headline/echo-headline";
import ElasticDividerBase from "../annnimate/elastic-divider/elastic-divider";
import FeatureDialogBase from "../annnimate/feature-dialog/feature-dialog";
import FloatingNavbarBase from "../annnimate/floating-navbar/floating-navbar";
import GooeyPreloaderBase from "../annnimate/gooey-preloader/gooey-preloader";
import HoverIndexBase from "../annnimate/hover-index/hover-index";
import ImageFlyInBase from "../annnimate/image-fly-in/image-fly-in";
import MagneticTagCloudBase from "../annnimate/magnetic-tag-cloud/magnetic-tag-cloud";
import MultiLevelDrawerMenuBase from "../annnimate/multi-level-drawer-menu/multi-level-drawer-menu";
import PricingBase from "../annnimate/pricing/pricing";
import ProcessRailBase from "../annnimate/process-rail/process-rail";
import RotatingWordsBase from "../annnimate/rotating-words/rotating-words";
import ScaleSliderBase from "../annnimate/scale-slider/scale-slider";
import SplitFlapBoardBase from "../annnimate/split-flap-board/split-flap-board";
import StackingCardsBase from "../annnimate/stacking-cards/stacking-cards";
import TextRevealBase from "../annnimate/text-reveal/text-reveal";

export const Accordion: any = AccordionBase;
export const AsciiOverlay: any = AsciiOverlayBase;
export const CurtainSlider: any = CurtainSliderBase;
export const DiagonalGallery: any = DiagonalGalleryBase;
export const DualScramble: any = DualScrambleBase;
export const EchoHeadline: any = EchoHeadlineBase;
export const ElasticDivider: any = ElasticDividerBase;
export const FeatureDialog: any = FeatureDialogBase;
export const FloatingNavbar: any = FloatingNavbarBase;
export const GooeyPreloader: any = GooeyPreloaderBase;
export const HoverIndex: any = HoverIndexBase;
export const ImageFlyIn: any = ImageFlyInBase;
export const MagneticTagCloud: any = MagneticTagCloudBase;
export const MultiLevelDrawerMenu: any = MultiLevelDrawerMenuBase;
export const Pricing: any = PricingBase;
export const ProcessRail: any = ProcessRailBase;
export const RotatingWords: any = RotatingWordsBase;
export const ScaleSlider: any = ScaleSliderBase;
export const SplitFlapBoard: any = SplitFlapBoardBase;
export const StackingCards: any = StackingCardsBase;
export const TextReveal: any = TextRevealBase;
