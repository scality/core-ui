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

const dropFiles = (container: HTMLElement, files: File[]) =>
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

  it('says a file outside accept is not an accepted type', async () => {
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
      await screen.findByText('notes.txt is not an accepted file type'),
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
    dropFiles(container, [textFile('first.txt'), textFile('second.txt')]);

    expect(await screen.findByText('first.txt')).toBeInTheDocument();
    expect(
      screen.getByText('second.txt exceeds the number of files allowed'),
    ).toBeInTheDocument();
    expect(onChange).toHaveBeenLastCalledWith([
      expect.objectContaining({ name: 'first.txt' }),
    ]);
  });

  it('says a file over maxSize is too large', async () => {
    const { container } = render(<Dropzone variant="inline" maxSize={1} />, {
      wrapper: Wrapper,
    });

    userEvent.upload(fileInput(container), textFile('big.txt'));

    expect(await screen.findByText('big.txt is too large')).toBeInTheDocument();
  });

  it('says a file under minSize is too small', async () => {
    const { container } = render(<Dropzone variant="inline" minSize={100} />, {
      wrapper: Wrapper,
    });

    userEvent.upload(fileInput(container), textFile('tiny.txt'));

    expect(
      await screen.findByText('tiny.txt is too small'),
    ).toBeInTheDocument();
  });

  it('falls back to the generic sentence for a custom validator', async () => {
    const { container } = render(
      <Dropzone
        variant="inline"
        validator={() => ({ code: 'name-taken', message: 'Name taken' })}
      />,
      { wrapper: Wrapper },
    );

    userEvent.upload(fileInput(container), textFile('key.txt'));

    expect(
      await screen.findByText("key.txt doesn't meet our requirements"),
    ).toBeInTheDocument();
  });

  it('gives one reason per file, the type first, when a file fails two checks', async () => {
    const { container } = render(
      <Dropzone
        variant="inline"
        accept={{ 'image/png': ['.png'] }}
        maxSize={1}
      />,
      { wrapper: Wrapper },
    );

    userEvent.upload(fileInput(container), textFile('notes.txt'));

    expect(
      await screen.findByText('notes.txt is not an accepted file type'),
    ).toBeInTheDocument();
    expect(screen.queryByText(/too large/)).not.toBeInTheDocument();
  });

  it.each([
    ['invalidType', { accept: { 'image/png': ['.png'] } }],
    ['tooLarge', { maxSize: 1 }],
    ['tooSmall', { minSize: 100 }],
  ] as const)('takes the %s reason from labels when one is given', async (key, props) => {
    const { container } = render(
      <Dropzone
        variant="inline"
        {...props}
        labels={{ [key]: 'is refused here' }}
      />,
      { wrapper: Wrapper },
    );

    userEvent.upload(fileInput(container), textFile('notes.txt'));

    expect(
      await screen.findByText('notes.txt is refused here'),
    ).toBeInTheDocument();
  });

  it('takes the tooManyFiles reason from labels when one is given', async () => {
    const { container } = render(
      <Dropzone
        variant="inline"
        labels={{ tooManyFiles: 'is one file too many' }}
      />,
      { wrapper: Wrapper },
    );
    dropFiles(container, [textFile('first.txt'), textFile('second.txt')]);

    expect(
      await screen.findByText('second.txt is one file too many'),
    ).toBeInTheDocument();
  });

  it('gives each refused file its own reason when several are refused at once', async () => {
    const { container } = render(
      <Dropzone
        variant="inline"
        multiple
        accept={{ 'image/png': ['.png'] }}
        maxSize={1}
      />,
      { wrapper: Wrapper },
    );
    dropFiles(container, [
      textFile('notes.txt'),
      new File(['content'], 'photo.png', { type: 'image/png' }),
    ]);

    expect(
      await screen.findByText(
        'notes.txt is not an accepted file type, photo.png is too large',
      ),
    ).toBeInTheDocument();
  });

  it.each([
    'inline',
    'large',
  ] as const)('places "or" on its own between the label and the button in the %s variant', (variant) => {
    const { container } = render(
      <Dropzone
        variant={variant}
        labels={{ label: 'Drop the certificate here', buttonLabel: 'Browse' }}
      />,
      { wrapper: Wrapper },
    );

    expect(screen.getByText('OR')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Browse' })).toBeInTheDocument();
    expect(container.textContent).toMatch(
      /Drop the certificate here\s*OR\s*Browse/,
    );
  });
});
