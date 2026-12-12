export type XlSiteProps = {
  id: string;
  className?: string;
};

export const defaultProps = {} as const satisfies Omit<XlSiteProps, 'id' | 'className'>;
