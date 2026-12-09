import React from 'react';
import { Dropzone } from '../../src/lib/components/dropzone/Dropzone';
import { Wrapper } from '../common';
export default {
  title: 'Components/Inputs/Dropzone',
  component: Dropzone,
  decorators: [
    (story) => <Wrapper style={{ minHeight: '10vh' }}>{story()}</Wrapper>,
  ],
};

export const Playground = {
  args: {
    variant: 'inline',
    multiple: false,
  },
};

export const ImportACertificate = {
  args: {
    variant: 'inline',
    multiple: false,
    accept: { 'application/x-pem-file': ['.pem', '.crt'] },
    labels: {
      label: 'Drag and drop the certificate here',
      buttonLabel: 'Browse',
    },
  },
};

export const InlineSingleFile = {
  args: {
    variant: 'inline',
    multiple: false,
  },
};

export const InlineMultipleFiles = {
  args: {
    variant: 'inline',
    multiple: true,
  },
};

export const LargeSingleFile = {
  args: {
    variant: 'large',
    multiple: false,
  },
};

export const LargeMulipleFiles = {
  args: {
    variant: 'large',
    multiple: true,
  },
};

export const OnlyAcceptsImage = {
  ...LargeMulipleFiles,
  args: {
    ...LargeMulipleFiles.args,
    accept: {
      'image/jpeg': [],
      'image/png': [],
    },
  },
};

export const InANarrowContainer = {
  args: {
    variant: 'inline',
    multiple: false,
    labels: {
      label: 'Drag and drop the certificate here',
      buttonLabel: 'Browse',
    },
  },
  decorators: [(story) => <div style={{ width: '320px' }}>{story()}</div>],
};
