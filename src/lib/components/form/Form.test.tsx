import { act, screen, render, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React, { useState } from 'react';
import { MemoryRouter, Route } from 'react-router';
import { setUIEventSink } from '../../telemetry';
import { getWrapper } from '../../testUtils';
import { Input } from '../inputv2/inputv2';
import { RoutePatternProvider, Routes } from '../routes/Routes.component';
import { Form, FormSection, FormGroup } from './Form.component';

describe('Form', () => {
  it('should submit when pressing Enter on a text input', async () => {
    const onSubmit = jest.fn((e) => e.preventDefault());
    render(
      <Form
        layout={{ kind: 'page', title: 'Test Form' }}
        onSubmit={onSubmit}
        rightActions={<button type="submit">Submit</button>}
      >
        <FormSection>
          <FormGroup
            id="text-field"
            label="Name"
            content={<input type="text" id="text-field" />}
          />
        </FormSection>
      </Form>,
    );

    const input = screen.getByRole('textbox');
    await act(() => userEvent.click(input));
    await act(() => userEvent.keyboard('{Enter}'));

    expect(onSubmit).toHaveBeenCalled();
  });

  it('still submits and keeps fields usable when responsive is enabled', async () => {
    const onSubmit = jest.fn((e) => e.preventDefault());
    render(
      <Form
        layout={{ kind: 'tab' }}
        responsive
        onSubmit={onSubmit}
        rightActions={<button type="submit">Submit</button>}
      >
        <FormSection>
          <FormGroup
            id="name-field"
            label="Name"
            content={<input type="text" id="name-field" />}
          />
        </FormSection>
      </Form>,
    );

    const input = screen.getByRole('textbox');
    await act(() => userEvent.type(input, 'hello'));
    expect(input).toHaveValue('hello');

    await act(() => userEvent.click(screen.getByText('Submit')));
    expect(onSubmit).toHaveBeenCalled();
  });

  /**
   * The separator must stay an ordinary space: the marker is held on the label's
   * last line by its wrapper, so a consumer's assertion on this name keeps matching.
   */
  it.each([
    ['partial', 'User name', true, 'User name *'],
    ['all', 'Description', false, 'Description (optional)'],
  ])('keeps the %s-mode marker in the field accessible name', (requireMode, label, required, expected) => {
    render(
      <Form
        layout={{ kind: 'tab' }}
        requireMode={requireMode as 'all' | 'partial'}
      >
        <FormSection>
          <FormGroup
            id="marker-field"
            label={label}
            required={required}
            content={<input type="text" id="marker-field" />}
          />
        </FormSection>
      </Form>,
    );

    expect(screen.getByRole('textbox')).toHaveAccessibleName(expected);
  });

  /**
   * The accessible name and the default `getByText` normalizer both collapse a
   * trailing space, so read the label's own text with an identity normalizer.
   */
  it('trims a trailing space off the label it renders', () => {
    render(
      <Form layout={{ kind: 'tab' }}>
        <FormSection>
          <FormGroup
            id="spaced-field"
            label="User name "
            required
            content={<input type="text" id="spaced-field" />}
          />
        </FormSection>
      </Form>,
    );

    expect(
      screen.getByText('User name', { normalizer: (text) => text }),
    ).toBeInTheDocument();
  });

  // jsdom has no layout, so the icon's position is out of reach here. What this pins
  // is that moving the icon out of its old wrapper kept it inside its label.
  it('keeps the help affordance inside the label it annotates', () => {
    render(
      <Form layout={{ kind: 'page', title: 'Test Form' }}>
        <FormSection>
          <FormGroup
            id="tls-field"
            label="Enable LDAP Over TLS"
            labelHelpTooltip="Encrypt the connection to the directory server."
            content={<input type="text" id="tls-field" />}
          />
        </FormSection>
      </Form>,
    );

    const help = screen.getByRole('button', {
      name: 'More information about Enable LDAP Over TLS',
    });
    expect(
      screen.getByText('Enable LDAP Over TLS').closest('label'),
    ).toContainElement(help);
  });

  describe('helper text position', () => {
    const { Wrapper } = getWrapper();
    const field = (
      helpErrorPosition?: 'right' | 'bottom',
      help?: string,
      error?: string,
    ) => (
      <FormSection>
        <FormGroup
          id="name"
          label="Name"
          content={<Input id="name" />}
          helpErrorPosition={helpErrorPosition}
          help={help}
          error={error}
        />
      </FormSection>
    );

    // The default text normalizer trims the non-breaking space in the placeholder.
    const placeholder = () =>
      screen.queryByText('\u00a0', { normalizer: (text) => text });

    it('keeps the placeholder beside the field by default', () => {
      render(field(), { wrapper: Wrapper });
      expect(placeholder()).toBeInTheDocument();
    });

    it('only shows a row below the field while there is a message', () => {
      const { rerender } = render(field('bottom'), { wrapper: Wrapper });
      const input = screen.getByRole('textbox', { name: 'Name' });
      expect(placeholder()).not.toBeInTheDocument();

      rerender(field('bottom', 'Use a unique name'));
      expect(input).toHaveAccessibleDescription('Use a unique name');

      rerender(field('bottom', 'Use a unique name', 'Name already taken'));
      expect(input).toHaveAccessibleDescription('Name already taken');

      rerender(field('bottom', '', ''));
      expect(input).not.toHaveAccessibleDescription();
      expect(placeholder()).not.toBeInTheDocument();
    });
  });

  describe('help button name', () => {
    it('names the help button after its label', () => {
      render(
        <Form layout={{ kind: 'tab' }}>
          <FormSection>
            <FormGroup
              id="reset-field"
              label="Failure reset time"
              labelHelpTooltip="How long before failures are forgotten."
              content={<input type="text" id="reset-field" />}
            />
          </FormSection>
        </Form>,
      );

      expect(
        screen.getByRole('button', {
          name: 'More information about Failure reset time',
        }),
      ).toBeInTheDocument();
    });

    it('tells apart several help buttons in one section', () => {
      render(
        <Form layout={{ kind: 'tab' }}>
          <FormSection>
            <FormGroup
              id="reset-field"
              label="Failure reset time"
              labelHelpTooltip="How long before failures are forgotten."
              content={<input type="text" id="reset-field" />}
            />
            <FormGroup
              id="retry-field"
              label="Retry count"
              labelHelpTooltip="How many times to retry."
              content={<input type="text" id="retry-field" />}
            />
          </FormSection>
        </Form>,
      );

      expect(
        screen.getByRole('button', {
          name: 'More information about Failure reset time',
        }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('button', {
          name: 'More information about Retry count',
        }),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole('button', { name: 'More information', exact: true }),
      ).not.toBeInTheDocument();
    });

    it('leaves a trailing space and the required marker out of the name', () => {
      render(
        <Form layout={{ kind: 'tab' }}>
          <FormSection>
            <FormGroup
              id="user-field"
              label="User name "
              required
              labelHelpTooltip="The login of the account."
              content={<input type="text" id="user-field" />}
            />
          </FormSection>
        </Form>,
      );

      expect(
        screen.getByRole('button', {
          name: 'More information about User name',
          exact: true,
        }),
      ).toBeInTheDocument();
    });
  });

  it('keeps the labelled field visible and usable with responsive shrink', async () => {
    render(
      <Form layout={{ kind: 'tab' }} responsive>
        <FormSection>
          <FormGroup
            id="email-field"
            label="Email"
            content={<input type="text" id="email-field" />}
          />
        </FormSection>
      </Form>,
    );
    expect(screen.getByText('Email')).toBeVisible();
    const input = screen.getByRole('textbox');
    await act(() => userEvent.type(input, 'x@y.z'));
    expect(input).toHaveValue('x@y.z');
  });
});

describe('Form submit telemetry', () => {
  let events: [string, Record<string, unknown>][];
  let unregister: () => void;

  beforeEach(() => {
    events = [];
    unregister = setUIEventSink((name, attributes) => {
      events.push([name, attributes]);
    });
  });
  afterEach(() => unregister());

  const NameForm = ({ submit }: { submit: (name: string) => unknown }) => {
    const [name, setName] = useState('');
    const [error, setError] = useState<string>();
    return (
      <Form
        layout={{ kind: 'page', title: 'Create bucket' }}
        onSubmit={(event) => {
          event.preventDefault();
          if (!name) {
            setError('Name is required');
            return;
          }
          setError(undefined);
          return submit(name);
        }}
        rightActions={<button type="submit">Create</button>}
      >
        <FormSection>
          <FormGroup
            id="name"
            label="Name"
            error={error}
            content={
              <input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            }
          />
        </FormSection>
      </Form>
    );
  };

  const submitted = () =>
    waitFor(() => expect(events.length).toBeGreaterThan(0)).then(() =>
      events.map(([name, attributes]) => [name, attributes['form.outcome']]),
    );

  it('reports submitted once the returned promise resolves', async () => {
    let resolve: () => void = () => {};
    render(
      <NameForm
        submit={() =>
          new Promise<void>((res) => {
            resolve = res;
          })
        }
      />,
    );

    await act(() => userEvent.type(screen.getByRole('textbox'), 'b'));
    await act(() => userEvent.click(screen.getByText('Create')));
    expect(events).toEqual([]);

    await act(async () => resolve());

    expect(await submitted()).toEqual([['ui.form_submit', 'submitted']]);
    expect(events[0][1]).toEqual(
      expect.objectContaining({
        'form.duration_ms': expect.any(Number),
        'form.settle_ms': expect.any(Number),
      }),
    );
  });

  it('reports failed when the returned promise rejects', async () => {
    const error = new Error('refused');
    render(<NameForm submit={() => Promise.reject(error)} />);

    await act(() => userEvent.type(screen.getByRole('textbox'), 'b'));
    await act(() => userEvent.click(screen.getByText('Create')));

    expect(await submitted()).toEqual([['ui.form_submit', 'failed']]);
  });

  it('times each attempt from the form being shown, then from the previous attempt', async () => {
    const now = jest.spyOn(Date, 'now');
    now.mockReturnValue(1_000);
    render(<NameForm submit={() => undefined} />);

    now.mockReturnValue(5_000);
    await act(() => userEvent.click(screen.getByText('Create')));
    await submitted();
    now.mockReturnValue(7_000);
    await act(() => userEvent.type(screen.getByRole('textbox'), 'b'));
    now.mockReturnValue(8_000);
    await act(() => userEvent.click(screen.getByText('Create')));
    await waitFor(() => expect(events).toHaveLength(2));

    expect(events.map(([, a]) => a['form.duration_ms'])).toEqual([
      4_000, 3_000,
    ]);
    now.mockRestore();
  });

  it('reports the route pattern the form was submitted on', async () => {
    render(
      <MemoryRouter initialEntries={['/buckets/create']}>
        <RoutePatternProvider>
          <Routes>
            <Route
              path="/buckets/create"
              element={<NameForm submit={() => Promise.resolve()} />}
            />
          </Routes>
        </RoutePatternProvider>
      </MemoryRouter>,
    );

    await act(() => userEvent.type(screen.getByRole('textbox'), 'b'));
    await act(() => userEvent.click(screen.getByText('Create')));

    await submitted();
    expect(events[0][1]['url.template']).toBe('/buckets/create');
  });
});
