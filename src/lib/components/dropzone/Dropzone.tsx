import { useState } from 'react';
import {
  DropzoneOptions,
  ErrorCode,
  FileRejection,
  useDropzone,
} from 'react-dropzone';
import styled, { css } from 'styled-components';
import { spacing, Stack, Wrap } from '../../spacing';

import { Box } from '../box/Box';
import { Button } from '../buttonv2/Buttonv2.component';
import { Icon } from '../icon/Icon.component';
import { Text } from '../text/Text.component';

const DropzoneContainer = styled.div<{
  $isDragActive: boolean;
  $variant: 'inline' | 'large';
}>`
  padding: ${spacing.r24};
  border: ${spacing.f2} dashed
    ${(props) =>
      !props.$isDragActive
        ? props.theme.textSecondary
        : props.theme.selectedActive};
  box-sizing: border-box;
  display: flex;
  ${(props) => (props.$variant === 'large' ? `text-align: center;` : ``)}
`;

/** Width the default inline line needs: icon, label, "or" and button side by side, 29.3rem. */
const INLINE_STACKS_BELOW = '30rem';

const ContentStack = styled(Stack)<{ $stacksWhenNarrow: boolean }>`
  ${(props) =>
    props.$stacksWhenNarrow &&
    css`
      flex-wrap: wrap;

      @container responsive (max-width: ${INLINE_STACKS_BELOW}) {
        /* The doubled class outranks the row Stack lays out from its own prop. */
        && {
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
      }
    `}
`;

const FileList = styled.div`
  max-height: 100px;
  overflow-y: auto;
  flex: 1;
  width: 100%;
`;
const FileListItem = styled(Wrap)`
  align-items: baseline;
  &:hover {
    background: ${(props) => props.theme.selectedActive};
  }
`;

const defaultDropzoneLabels = {
  doesnt_meet_our_requirements: "doesn't meet our requirements",
  invalidType: 'is not an accepted file type',
  tooLarge: 'is too large',
  tooSmall: 'is too small',
  tooManyFiles: 'exceeds the number of files allowed',
  or: 'OR',
  label: 'Drag and drop files and folders here',
  buttonLabel: 'Add files',
  buttonAddMoreLabel: 'Add more files',
};

const reasonLabelByCode: Record<string, keyof typeof defaultDropzoneLabels> = {
  [ErrorCode.FileInvalidType]: 'invalidType',
  [ErrorCode.FileTooLarge]: 'tooLarge',
  [ErrorCode.FileTooSmall]: 'tooSmall',
  [ErrorCode.TooManyFiles]: 'tooManyFiles',
} satisfies Record<ErrorCode, keyof typeof defaultDropzoneLabels>;

const rejectionReason = (
  rejection: FileRejection,
  labels: typeof defaultDropzoneLabels,
) =>
  labels[
    reasonLabelByCode[rejection.errors[0]?.code] ??
      'doesnt_meet_our_requirements'
  ];

/**
 * How a form takes files rather than typed values: a drop target with a button
 * of its own for picking them, holding the accepted list itself.
 */
export function Dropzone({
  labels,
  onChange,
  variant,
  ...dropzoneOptions
}: DropzoneOptions & {
  /**
   * `inline` puts the texts and the button on one line for a form row, and
   * stacks them centred once the zone is too narrow to hold that line. `large`
   * stacks and centres them at every width, for a page or step whose main task
   * is providing files.
   *
   * `inline` needs a parent that gives it a definite width (block layout or a
   * flex grow factor); it does not size to its content.
   */
  variant: 'inline' | 'large';
  /**
   * Overrides the default English texts. Each rejection reason (`invalidType`,
   * `tooLarge`, `tooSmall`, `tooManyFiles`, and `doesnt_meet_our_requirements` for
   * any other check) follows the refused file's name: "notes.txt is too large".
   */
  labels?: Partial<typeof defaultDropzoneLabels>;
  /** Receives every file the zone holds, after a drop, a pick or a removal. */
  onChange?: (files: File[]) => void;
}) {
  const allLabels = { ...defaultDropzoneLabels, ...labels };
  const [acceptedFiles, setAcceptedFiles] = useState<File[]>([]);
  const { getRootProps, getInputProps, isDragActive, fileRejections } =
    useDropzone({
      ...dropzoneOptions,
      // react-dropzone defaults multiple to true, which would accept several files while onDrop below keeps only one.
      multiple: dropzoneOptions.multiple ?? false,
      onDrop: (acceptedFiles, rejectedFiles, e) => {
        const { multiple } = dropzoneOptions;

        setAcceptedFiles((alreadyAcceptedFiles) => {
          const singleFileAlreadyHasFile =
            !multiple && alreadyAcceptedFiles.length === 1;

          const newAcceptedFiles = singleFileAlreadyHasFile
            ? alreadyAcceptedFiles
            : [...alreadyAcceptedFiles, ...acceptedFiles];

          if (onChange) {
            onChange(newAcceptedFiles);
          }
          return newAcceptedFiles;
        });
        if (dropzoneOptions.onDrop) {
          dropzoneOptions.onDrop(acceptedFiles, rejectedFiles, e);
        }
      },
    });
  const { multiple } = dropzoneOptions;

  const { onClick, ...rootProps } = getRootProps();

  const removeFile = (fileIndex: number) => {
    setAcceptedFiles((alreadyAcceptedFiles) => {
      const newAcceptedFiles = [...alreadyAcceptedFiles];
      newAcceptedFiles.splice(fileIndex, 1);
      if (onChange) {
        onChange(newAcceptedFiles);
      }
      return newAcceptedFiles;
    });
  };

  return (
    <Stack direction="vertical">
      <DropzoneContainer
        {...rootProps}
        $isDragActive={isDragActive}
        $variant={variant}
      >
        <input {...getInputProps()} />
        {/* Declares the `responsive` container that ContentStack's width query reads. Only the
            inline variant has that query. */}
        <Box container={variant === 'inline'} flex="1">
          {!multiple && acceptedFiles.length === 1 ? (
            <FileListItem>
              <Text>{acceptedFiles[0].name}</Text>
              <Button
                icon={<Icon name="Close" />}
                tooltip={{ overlay: 'Remove' }}
                aria-label={`Remove ${acceptedFiles[0].name}`}
                type="button"
                onClick={() => {
                  removeFile(0);
                }}
              />
            </FileListItem>
          ) : multiple && acceptedFiles.length > 0 ? (
            <Stack direction="vertical">
              <Button
                icon={
                  variant === 'large' ? <Icon name="Create-add" /> : undefined
                }
                variant="secondary"
                type="button"
                label={allLabels.buttonAddMoreLabel}
                onClick={onClick}
              />
              <FileList>
                {acceptedFiles.map((file, index) => (
                  <FileListItem key={index}>
                    <Text>{file.name}</Text>
                    <Button
                      icon={<Icon name="Close" />}
                      tooltip={{ overlay: 'Remove' }}
                      aria-label={`Remove ${file.name}`}
                      type="button"
                      onClick={() => {
                        removeFile(index);
                      }}
                    />
                  </FileListItem>
                ))}
              </FileList>
            </Stack>
          ) : (
            <ContentStack
              direction={variant === 'large' ? 'vertical' : 'horizontal'}
              gap={'f16'}
              $stacksWhenNarrow={variant === 'inline'}
            >
              <Text>
                <Icon name="Upload" size="3x" />
              </Text>
              <Text>{allLabels.label}</Text>
              <Text>{allLabels.or}</Text>
              <Button
                icon={
                  variant === 'large' ? <Icon name="Create-add" /> : undefined
                }
                label={allLabels.buttonLabel}
                variant="secondary"
                type="button"
                onClick={onClick}
              />
            </ContentStack>
          )}
        </Box>
      </DropzoneContainer>
      <Text variant="Smaller" isEmphazed color="statusCritical">
        {fileRejections.length > 0 ? (
          fileRejections
            .map(
              (rejection) =>
                `${rejection.file.name} ${rejectionReason(rejection, allLabels)}`,
            )
            .join(', ')
        ) : (
          <>&nbsp;</>
        )}
      </Text>
    </Stack>
  );
}
