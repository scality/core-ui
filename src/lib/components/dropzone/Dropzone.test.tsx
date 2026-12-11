import type { PropsWithChildren } from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CoreUiThemeProvider } from '../coreuithemeprovider/CoreUiThemeProvider';
import { coreUIAvailableThemes } from '../../style/theme';
import { Dropzone } from './Dropzone';

const Wrapper = ({ children }: PropsWithChildren) => (
  <CoreUiThemeProvider theme={coreUIAvailableThemes.darkRebrand}>
    {children}
  </CoreUiThemeProvider>
);

const fileInput = (container: HTMLElement) =>
  container.querySelector('input[type="file"]') as HTMLInputElement;

const textFile = (name: string) =>
  new File(['content'], name, { type: 'text/plain' });

describe('Dropzone', () => {
  it('lists the picked files and reports them through onChange', async () => {
    const onChange = jest.fn();
    const { container } = render(
      <Dropzone variant="large" multiple onChange={onChange} />,
      { wrapper: Wrapper },
    );

    userEvent.upload(fileInput(container), [
      textFile('first.txt'),
      textFile('second.txt'),
    ]);

    expect(await screen.findByText('first.txt')).toBeInTheDocument();
    expect(screen.getByText('second.txt')).toBeInTheDocument();
    expect(onChange).toHaveBeenLastCalledWith([
      expect.objectContaining({ name: 'first.txt' }),
      expect.objectContaining({ name: 'second.txt' }),
    ]);
  });

  it('removes a file and reports the remaining list', async () => {
    const onChange = jest.fn();
    const { container } = render(
      <Dropzone variant="inline" onChange={onChange} />,
      { wrapper: Wrapper },
    );

    userEvent.upload(fileInput(container), textFile('key.txt'));
    userEvent.click(
      await screen.findByRole('button', { name: 'Remove key.txt' }),
    );

    await waitFor(() =>
      expect(screen.queryByText('key.txt')).not.toBeInTheDocument(),
    );
    expect(onChange).toHaveBeenLastCalledWith([]);
  });

  it('removes one file from a list and keeps the others', async () => {
    const onChange = jest.fn();
    const { container } = render(
      <Dropzone variant="inline" multiple onChange={onChange} />,
      { wrapper: Wrapper },
    );

    userEvent.upload(fileInput(container), [
      textFile('first.txt'),
      textFile('second.txt'),
      textFile('third.txt'),
    ]);
    userEvent.click(
      await screen.findByRole('button', { name: 'Remove second.txt' }),
    );

    await waitFor(() =>
      expect(screen.queryByText('second.txt')).not.toBeInTheDocument(),
    );
    expect(screen.getByText('first.txt')).toBeInTheDocument();
    expect(screen.getByText('third.txt')).toBeInTheDocument();
    expect(onChange).toHaveBeenLastCalledWith([
      expect.objectContaining({ name: 'first.txt' }),
      expect.objectContaining({ name: 'third.txt' }),
    ]);
  });

  it('keeps the file already held when a single-file zone receives another', async () => {
    const onChange = jest.fn();
    const { container } = render(
      <Dropzone variant="inline" multiple={false} onChange={onChange} />,
      { wrapper: Wrapper },
    );

    userEvent.upload(fileInput(container), textFile('first.txt'));
    expect(await screen.findByText('first.txt')).toBeInTheDocument();
    userEvent.upload(fileInput(container), textFile('second.txt'));

    await waitFor(() => expect(onChange).toHaveBeenCalledTimes(2));
    expect(screen.getByText('first.txt')).toBeInTheDocument();
    expect(screen.queryByText('second.txt')).not.toBeInTheDocument();
    expect(onChange).toHaveBeenLastCalledWith([
      expect.objectContaining({ name: 'first.txt' }),
    ]);
  });

  it('shows a requirements error for a file outside accept', async () => {
    const onChange = jest.fn();
    const { container } = render(
      <Dropzone
        variant="inline"
        accept={{ 'image/png': ['.png'] }}
        onChange={onChange}
      />,
      { wrapper: Wrapper },
    );

    userEvent.upload(fileInput(container), textFile('notes.txt'));

    expect(
      await screen.findByText("notes.txt doesn't meet our requirements"),
    ).toBeInTheDocument();
    expect(onChange).toHaveBeenLastCalledWith([]);
  });

  it.each([
    ['false', { multiple: false }],
    ['not set', {}],
  ])('keeps the first of several dropped files when multiple is %s', async (_, props) => {
    const onChange = jest.fn();
    const { container } = render(
      <Dropzone variant="inline" {...props} onChange={onChange} />,
      { wrapper: Wrapper },
    );
    const files = [textFile('first.txt'), textFile('second.txt')];

    fireEvent.drop(fileInput(container).parentElement as HTMLElement, {
      dataTransfer: {
        files,
        items: files.map((file) => ({
          kind: 'file',
          type: file.type,
          getAsFile: () => file,
        })),
        types: ['Files'],
      },
    });

    expect(await screen.findByText('first.txt')).toBeInTheDocument();
    expect(
      screen.getByText("second.txt doesn't meet our requirements"),
    ).toBeInTheDocument();
    expect(onChange).toHaveBeenLastCalledWith([
      expect.objectContaining({ name: 'first.txt' }),
    ]);
  });
});
