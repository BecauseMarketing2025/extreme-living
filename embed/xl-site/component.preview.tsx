// Editor preview: the live site loads from GitHub here too.
import React from 'react';
import type { ComponentProps, FC } from 'react';
import { withDefaults } from '@wix/react-component-utils';
import Component from './xl-site';
import { defaultProps } from './xl-site.props';

const XlSitePreview: FC<ComponentProps<typeof Component>> = (props) => <Component {...props} />;

export default withDefaults(XlSitePreview, defaultProps);
