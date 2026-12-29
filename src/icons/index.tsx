import type { SVGProps } from "react";

/**
 * Hand-drawn 24×24 icons: solid, chunky and a touch crooked, like the blocks and
 * headings around them. No icon library: the CSP allows nothing off-origin.
 */
type P = SVGProps<SVGSVGElement> & { size?: number };

const icon = (d: string) =>
  function Icon({ size = 16, ...rest }: P) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden {...rest}>
        <path d={d} />
      </svg>
    );
  };

export const IconLeft = icon("M14.6 2 19 5.9 12.7 12.2 18.7 18.3 14.5 22 4.6 12.300Z");
export const IconRight = icon("M9.4 2 5 5.9 11.3 12.2 5.3 18.3 9.5 22 19.4 12.300Z");
export const IconClose = icon("M5.8 2.2 12 8.3 18.4 2 22 5.7 15.7 12 21.8 18 18.2 21.8 12 15.7 5.7 22 2 18.3 8.3 12 2.2 5.900Z");
export const IconCross = IconClose;
export const IconCheck = icon("M2 12.9 6 9 10 12.9 18.5 3.6 22.5 7.3 10.2 20.700Z");
export const IconStats = icon("M2 12.4 7.3 12 7.5 21.500H2ZM9.3 2.3 14.7 2.600V21.500H9.200ZM16.5 8 22 7.700V21.500H16.600Z");
export const IconHelp = icon("M4.7 8.600C4.7 4.2 7.9 1.5 12.2 1.5 16.6 1.5 19.7 4 19.7 7.8 19.7 12.2 14.5 12.3 14.5 15.800H9.300C9.3 11.2 14.3 10.9 14.3 8 14.3 6.8 13.4 6 12.1 6 10.7 6 9.8 7 9.8 8.700ZM9.2 17.7 14.7 17.500V22.600H9.200Z");
export const IconShare = icon("M12 1 18.7 8.200H14.500V15.400H9.600V8.200H5.300ZM2 12H6.600V18H17.400V12H22V22.500H2Z");
export const IconHeart = icon("M12 21.800C6 17.6 1.5 13.5 1.5 8.5 1.5 2.5 9 .8 12 5.6 15 .8 22.5 2.5 22.5 8.5 22.5 13.5 18 17.6 12 21.800Z");
export const IconSkip = icon("M2 3.5 11.5 11.9 2 20.500ZM12 3.5 22 12 12 20.500Z");
export const IconRefresh = icon("M12.2 3C14.8 3 17 4 18.6 5.600L21.8 2.500V11.500H12.700L15.6 8.600C14.7 7.8 13.5 7.4 12.2 7.4 9.6 7.4 7.5 9.5 7.5 12.200S9.6 17 12.2 17C14 17 15.5 16.1 16.3 14.600L20.3 16.600C18.8 19.6 15.7 21.5 12.2 21.5 7 21.5 3 17.3 3 12.200S7 3 12.2 3Z");
export const IconCalendar = icon("M5.5 1.500H9.200V4H14.800V1.500H18.500V4H22V9H2V4H5.500ZM2 10.800H22L21.7 22.500H2.300ZM12.5 13.500V19.500H18.500V13.500Z");
export const IconInfinity = icon("M6.7 5.500C9 5.5 10.6 6.8 12 8.5 13.4 6.8 15 5.5 17.3 5.5 20.9 5.5 23.5 8.4 23.5 12S20.9 18.5 17.3 18.500C15 18.5 13.4 17.2 12 15.5 10.6 17.2 9 18.5 6.7 18.5 3.1 18.5.5 15.6.5 12S3.1 5.5 6.7 5.500ZM6.7 9.500C5.3 9.5 4.3 10.6 4.3 12S5.3 14.5 6.7 14.500C7.9 14.5 8.8 13.4 9.7 12 8.8 10.6 7.9 9.5 6.7 9.500ZM17.3 9.500C16.1 9.5 15.2 10.6 14.3 12 15.2 13.4 16.1 14.5 17.3 14.5 18.7 14.5 19.7 13.4 19.7 12S18.7 9.5 17.3 9.500Z");
export const IconNote = icon("M7.5 4.2 22 1.200V16.800C22 19.2 20 21 17.5 21S13.3 19.7 13.3 17.8 15.2 14.3 17.5 14.300C18 14.3 18.2 14.3 18.5 14.400V8.400L11 10V19.200C11 21.5 9 23 6.5 23S2 21.7 2 19.8 4 16.3 6.5 16.300C6.9 16.3 7.2 16.3 7.5 16.400Z");
export const IconFlame = icon("M11 1C16 4 20.5 9 20.5 14.5 20.5 19.5 17 23 12 23S3.5 19.5 3.5 14.700C3.5 11.5 5 8.8 7 7 7.2 9 8 10.2 9.3 10.7 11.3 8 11.7 4.5 11 1ZM12.2 12.500C12 15 8.8 15.5 8.8 18 8.8 19.7 10.2 20.6 12 20.600S15.3 19.5 15.3 17.600C15.3 15.5 13.8 14 12.2 12.500Z");
