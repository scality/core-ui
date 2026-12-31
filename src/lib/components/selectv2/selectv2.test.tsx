import {
  act,
  screen,
  render as testingRender,
  waitFor,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React, { useState, useRef } from 'react';
import { Option, Select, type SelectRef } from '../selectv2/Selectv2.component';
import type { GroupBase } from 'react-select';

const render = (args) => {
  return testingRender(args);
};

const generateOptionsData = (n: number) =>
  Array.from(new Array(n), (_, index) => ({
    label: `Item ${index}`,
    value: index.toString(),
    'data-testid': `option${index}`,
  }));

const generateOptions = (n: number) => {
  return generateOptionsData(n).map((o, i) => (
    <Option key={i} {...o} value={o.value}>
      {o.label}
    </Option>
  ));
};
const optionsWithScrollSearchBar = generateOptions(10); // more than 8 options should display searchbar + scrollbar

const simpleOptions = generateOptions(4); // less than 5 options should not displays any scroll/search bar

const SelectWrapper = (props) => {
  const [value, setValue] = useState<string | null>(null);
  return (
    <Select value={value} onChange={(value) => setValue(value)} {...props}>
      {props.children || simpleOptions}
    </Select>
  );
};

const SelectReset = (props) => {
  const [value, setValue] = useState('default');

  const handleChange = (value) => {
    setValue(value);
  };
  return (
    <>
      <button onClick={() => setValue('')}>reset</button>
      <Select value={value} onChange={handleChange} {...props}>
        {props.children}
      </Select>
    </>
  );
};

describe('SelectV2', () => {
  const selectors = {
    option: (name: string | RegExp) => screen.getByRole('option', { name }),
    options: () => screen.queryAllByRole('option'),
    select: () => screen.getByRole('combobox'),
    control: () =>
      screen
        .getByRole('combobox')
        .closest('.sc-select__control') as HTMLElement,
    noOptions: () => screen.getByText(/No options/i),
    highlightedText: () => screen.getByRole('mark'),
  };

  it('should throw error if <Option/> is outside <Select/>', () => {
    // mock console.error as this is the only way to silent expected error thrown by the component
    const consoleErrorFn = jest
      .spyOn(console, 'error')
      .mockImplementation(() => jest.fn());
    expect(() => render(<Option value="Option 1" />)).toThrow();
    consoleErrorFn.mockRestore();
  });

  it('should open/close on click', async () => {
    render(<SelectWrapper />);
    await waitFor(() => screen.queryAllByRole('img', { hidden: true }));
    const select = selectors.select();
    expect(select).toBeInTheDocument();
    let options = selectors.options();
    expect(options).toHaveLength(0);

    // should open on click
    await act(() => userEvent.click(selectors.control()));
    simpleOptions.forEach((opt) => {
      const option = selectors.option(opt.props.label);
      expect(option).toBeInTheDocument();
    });

    await act(() => userEvent.click(selectors.control()));
    options = selectors.options();
    expect(options).toHaveLength(0);
  });

  it('should open/close with keyboard', async () => {
    render(<SelectWrapper />);
    await waitFor(() => screen.queryAllByRole('img', { hidden: true }));
    const select = selectors.select();
    expect(select).toBeInTheDocument();
    const options = selectors.options();
    expect(options).toHaveLength(0);

    // should open on Enter
    userEvent.tab();
    await act(() => userEvent.keyboard('{Enter}'));
    simpleOptions.forEach((opt) => {
      const option = selectors.option(opt.props.label);
      expect(option).toBeInTheDocument();
    });

    // should close on Enter
    userEvent.keyboard('{Enter}');
    expect(options).toHaveLength(0);

    // should open on ArrowDown
    userEvent.tab();
    userEvent.keyboard('{ArrowDown}');
    simpleOptions.forEach((opt) => {
      const option = selectors.option(opt.props.label);
      expect(option).toBeInTheDocument();
    });
  });

  it('should display custom placeholder', async () => {
    const placeholder = 'My placeholder...';
    render(<SelectWrapper placeholder={placeholder} />);
    await waitFor(() => screen.queryAllByRole('img', { hidden: true }));
    expect(screen.getByText(placeholder)).toBeInTheDocument();
  });

  it('should be disabled', async () => {
    render(
      <SelectWrapper value="1" disabled={true}>
        {simpleOptions}
      </SelectWrapper>,
    );
    userEvent.tab();
    const select = selectors.select();
    expect(select).not.toHaveFocus();
    const input = selectors.select();
    await act(() => userEvent.click(input));
    const options = selectors.options();
    expect(options).toHaveLength(0);
  });

  it('should display no option', async () => {
    render(
      <SelectWrapper>
        <></>
      </SelectWrapper>,
    );
    await waitFor(() => screen.queryAllByRole('img', { hidden: true }));
    const select = selectors.select();
    await act(() => userEvent.click(select));
    const noOptions = selectors.noOptions();
    expect(noOptions).toBeInTheDocument();
  });

  it('should filter and highlight on search', async () => {
    render(<SelectWrapper>{optionsWithScrollSearchBar} </SelectWrapper>);
    await waitFor(() => screen.queryAllByRole('img', { hidden: true }));
    const select = selectors.select();
    await act(() => userEvent.click(select));
    const input = selectors.select();

    userEvent.type(input, '2');
    const options = selectors.options();
    expect(options).toHaveLength(1);
    const searchedText = selectors.highlightedText();
    expect(searchedText).toHaveTextContent('2');
  });

  it('should unfocus the search input when the select is closed', async () => {
    render(<SelectWrapper>{optionsWithScrollSearchBar} </SelectWrapper>);
    await waitFor(() => screen.queryAllByRole('img', { hidden: true }));
    const select = selectors.select();
    await act(() => userEvent.click(select));
    let input = selectors.select();
    expect(input).toHaveFocus();
    const option = selectors.option(/Item 1/);
    await act(() => userEvent.click(option));
    input = selectors.select();
    expect(input).not.toHaveFocus();
  });

  it('should be possible to use searchbar when option is selected', async () => {
    render(
      <SelectWrapper value="1">{optionsWithScrollSearchBar}</SelectWrapper>,
    );
    expect(screen.getByText(/Item 1/)).toBeVisible();
    const select = selectors.select();
    await act(() => userEvent.click(select));
    const input = selectors.select();
    userEvent.type(input, '2');
    expect(screen.queryByText(/Item 1/)).not.toBeInTheDocument();
    const options = selectors.options();
    expect(options).toHaveLength(1);
  });

  it('should select/unselect option with keyboard', async () => {
    render(<SelectWrapper />);
    await waitFor(() => screen.queryAllByRole('img', { hidden: true }));
    userEvent.tab();
    act(() => userEvent.keyboard('{ArrowDown}'));

    // should select first option
    await act(() => userEvent.keyboard('{Enter}'));
    expect(selectors.control()).toHaveTextContent('Item 0');

    // should select second option
    userEvent.tab();
    await act(() => userEvent.keyboard('{ArrowDown}'));
    await act(() => userEvent.keyboard('{ArrowDown}'));

    await act(() => userEvent.keyboard('{Enter}'));
    expect(selectors.control()).toHaveTextContent('Item 1');
  });

  it('should not trigger implicit form submission when Enter is pressed on a closed Select', async () => {
    const onSubmit = jest.fn((e) => e.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <SelectWrapper />
        <button type="submit">Submit</button>
      </form>,
    );
    await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

    userEvent.tab();
    await act(() => userEvent.keyboard('{Enter}'));

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('should not trigger implicit form submission when Enter is pressed on a searchable Select', async () => {
    const onSubmit = jest.fn((e) => e.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <SelectWrapper>{optionsWithScrollSearchBar}</SelectWrapper>
        <button type="submit">Submit</button>
      </form>,
    );
    await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

    const select = selectors.select();
    await act(() => userEvent.click(select));
    const input = selectors.select();
    await act(() => userEvent.type(input, 'Item 9'));
    await act(() => userEvent.keyboard('{Enter}'));

    // Enter still selects the highlighted option, it just doesn't submit the form
    expect(selectors.control()).toHaveTextContent('Item 9');
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('should scroll to selected value when opening select', async () => {
    render(
      // A window narrower than the ten options, so there is an offset to assert on.
      <SelectWrapper
        value={optionsWithScrollSearchBar[9].props.value}
        itemsPerScrollWindow={4}
      >
        {optionsWithScrollSearchBar}
      </SelectWrapper>,
    );
    const select = selectors.select();
    await act(() => userEvent.click(select));
    const option = selectors.option(/Item 9/);
    expect(screen.queryByRole('option', { name: /Item 1/i })).toBeNull();
    expect(option).toBeVisible();
  });

  it('should be able to reset the value', async () => {
    render(<SelectReset>{simpleOptions}</SelectReset>);
    const button = screen.getByText(/reset/);
    await act(() => userEvent.click(button));
    expect(selectors.control()).toHaveTextContent('Select...');
  });

  it('should not be possible to select an option if it is disabled', async () => {
    render(
      <SelectWrapper>
        <Option value="1" disabled>
          Item 1
        </Option>
        <Option value="2">Item 2</Option>
      </SelectWrapper>,
    );
    const select = selectors.select();
    await act(() => userEvent.click(select));
    const option = selectors.option(/Item 1/);

    await act(() => userEvent.click(option));
    const option2 = selectors.option(/Item 2/);
    expect(option2).toBeVisible();
  });

  it('should display a tooltip if the option is disabled with a reason', async () => {
    render(
      <SelectWrapper>
        <Option value="1" disabled disabledReason="This option is disabled">
          Item 1
        </Option>
      </SelectWrapper>,
    );
    const select = selectors.select();
    await act(() => userEvent.click(select));
    const option = selectors.option(/Item 1/);
    expect(option).toHaveAttribute('aria-disabled', 'true');
    await act(() => userEvent.hover(option));
    const tooltip = screen.getByText(/This option is disabled/);
    expect(tooltip).toBeInTheDocument();
  });

  it('should select with the right selector', async () => {
    const accounts = [
      {
        name: 'Account 1',
      },
      {
        name: 'Account 2',
      },
    ];

    const MyWrapper = () => {
      const [value, setValue] = useState('');
      return (
        <Select
          id="select-account"
          value={value}
          onChange={(accountName) => {
            setValue(accountName);
          }}
          size="1/2"
          placeholder="Select Account"
        >
          {accounts.map((account) => (
            <Select.Option key={`${account.name}`} value={account.name}>
              {account.name}
            </Select.Option>
          ))}
        </Select>
      );
    };

    render(<MyWrapper />);

    const singleSelect = screen.getByRole('combobox');
    await act(() => userEvent.click(singleSelect));

    await act(() =>
      userEvent.click(screen.getByRole('option', { name: /account 1/i })),
    );
  });

  it('is named by aria-label when no label element points at it', async () => {
    render(<SelectWrapper id="status-filter" aria-label="Filter by status" />);

    expect(
      await screen.findByRole('combobox', { name: 'Filter by status' }),
    ).toBeInTheDocument();
  });

  it('is named by the element aria-labelledby points at', async () => {
    render(
      <>
        <h2 id="status-heading">Status</h2>
        <SelectWrapper id="status-filter" aria-labelledby="status-heading" />
      </>,
    );

    expect(
      await screen.findByRole('combobox', { name: 'Status' }),
    ).toBeInTheDocument();
  });

  it('shows the icon of the selected option in the control', async () => {
    render(
      <Select id="region" value="paris" onChange={() => {}}>
        <Option value="paris" icon={<span data-testid="paris-icon" />}>
          Paris
        </Option>
        <Option value="oregon">Oregon</Option>
      </Select>,
    );

    expect(await screen.findByTestId('paris-icon')).toBeInTheDocument();
    expect(selectors.control()).toContainElement(
      screen.getByTestId('paris-icon'),
    );
  });

  it('tells several selects apart by their labels', async () => {
    const MyWrapperWith2Select = () => {
      const [value, setValue] = useState('');
      const [value2, setValue2] = useState('');
      const accounts = [
        {
          name: 'Account 1',
        },
        {
          name: 'Account 2',
        },
      ];
      const users = [
        {
          name: 'User 1',
        },
        {
          name: 'User 2',
        },
      ];
      return (
        <div>
          <label htmlFor="select-account">Account</label>
          <Select
            id="select-account"
            value={value}
            onChange={(accountName) => {
              setValue(accountName);
            }}
            size="1/2"
            placeholder="Select Account"
          >
            {accounts.map((account) => (
              <Select.Option key={`${account.name}`} value={account.name}>
                {account.name}
              </Select.Option>
            ))}
          </Select>
          <label htmlFor="select-user">User</label>
          <Select
            id="select-user"
            value={value2}
            onChange={(accountName) => {
              setValue2(accountName);
            }}
            size="1/2"
            placeholder="Select User"
          >
            {users.map((user) => (
              <Select.Option key={`${user.name}`} value={user.name}>
                {user.name}
              </Select.Option>
            ))}
          </Select>
        </div>
      );
    };

    render(<MyWrapperWith2Select />);

    await act(() =>
      userEvent.click(screen.getByRole('combobox', { name: 'Account' })),
    );

    await act(() =>
      userEvent.click(screen.getByRole('option', { name: /account 1/i })),
    );

    await act(() =>
      userEvent.click(screen.getByRole('combobox', { name: 'User' })),
    );

    await act(() =>
      userEvent.click(screen.getByRole('option', { name: /user 1/i })),
    );
  });

  it('tells apart several selects offering the same options by their labels', async () => {
    const MyWrapperWith2Select = () => {
      const [value, setValue] = useState('');
      const [value2, setValue2] = useState('');
      const accounts = [
        {
          name: 'Account 1',
        },
        {
          name: 'Account 2',
        },
      ];
      const accounts2 = [
        {
          name: 'Account 1',
        },
        {
          name: 'Account 2',
        },
      ];
      return (
        <div style={{ display: 'flex' }}>
          <label htmlFor="select-account">Account</label>
          <Select
            id="select-account"
            value={value}
            onChange={(accountName) => {
              setValue(accountName);
            }}
            size="1/2"
            placeholder="Select Account"
          >
            {accounts.map((account) => (
              <Select.Option key={`${account.name}`} value={account.name}>
                {account.name}
              </Select.Option>
            ))}
          </Select>
          <label htmlFor="select-account2">Second account</label>
          <Select
            id="select-account2"
            value={value2}
            onChange={(accountName) => {
              setValue2(accountName);
            }}
            size="1"
            placeholder="Select Second Account"
          >
            {accounts2.map((user) => (
              <Select.Option key={`${user.name}`} value={user.name}>
                {user.name}
              </Select.Option>
            ))}
          </Select>
        </div>
      );
    };

    render(<MyWrapperWith2Select />);

    await act(() =>
      userEvent.click(screen.getByRole('combobox', { name: 'Account' })),
    );
    await act(() =>
      userEvent.click(screen.getByRole('combobox', { name: 'Second account' })),
    );

    /**
     * This is possible because only 1 select can be open at a time
     */
    await act(() =>
      userEvent.click(screen.getByRole('option', { name: /account 1/i })),
    );
  });

  describe('Ref API', () => {
    it('should expose focus method via ref', async () => {
      const RefTestComponent = () => {
        const selectRef =
          useRef<SelectRef<unknown, boolean, GroupBase<unknown>>>(null);
        const [value, setValue] = useState<string>('');

        return (
          <div>
            <button onClick={() => selectRef.current?.focus()}>Focus</button>
            <Select
              id="ref-test"
              value={value}
              onChange={(value) => setValue(value)}
              ref={selectRef}
              placeholder="Select with ref"
            >
              {simpleOptions}
            </Select>
          </div>
        );
      };

      render(<RefTestComponent />);
      expect(selectors.select()).not.toHaveFocus();

      await act(() =>
        userEvent.click(screen.getByRole('button', { name: /Focus/i })),
      );
      expect(selectors.select()).toHaveFocus();
    });

    it('should expose openMenu and closeMenu methods via ref', async () => {
      const RefTestComponent = () => {
        const selectRef =
          useRef<SelectRef<unknown, boolean, GroupBase<unknown>>>(null);
        const [value, setValue] = useState<string>('');

        return (
          <div>
            <button onClick={() => selectRef.current?.openMenu()}>
              Open Menu
            </button>
            <button onClick={() => selectRef.current?.closeMenu()}>
              Close Menu
            </button>
            <Select
              id="ref-test"
              value={value}
              onChange={(value) => setValue(value)}
              ref={selectRef}
              placeholder="Select with ref"
            >
              {simpleOptions}
            </Select>
          </div>
        );
      };

      render(<RefTestComponent />);
      expect(selectors.options()).toHaveLength(0);

      await act(() =>
        userEvent.click(screen.getByRole('button', { name: /Open Menu/i })),
      );
      expect(selectors.options().length).toBeGreaterThan(0);
      simpleOptions.forEach((opt) => {
        const option = selectors.option(opt.props.label);
        expect(option).toBeInTheDocument();
      });

      await act(() =>
        userEvent.click(screen.getByRole('button', { name: /Close Menu/i })),
      );
      expect(selectors.options()).toHaveLength(0);
    });

    it('should expose setValue and clearValue methods via ref', async () => {
      const handleChange = jest.fn();

      const RefTestComponent = () => {
        const [value, setValue] = useState('');
        const selectRef =
          useRef<SelectRef<unknown, boolean, GroupBase<unknown>>>(null);

        return (
          <div>
            <button onClick={() => selectRef.current?.setValue('0')}>
              Set Value
            </button>
            <button onClick={() => selectRef.current?.clearValue()}>
              Clear
            </button>
            <Select
              id="ref-test"
              value={value}
              onChange={(newValue) => {
                setValue(newValue);
                handleChange(newValue);
              }}
              ref={selectRef}
              placeholder="Select with ref"
            >
              {simpleOptions}
            </Select>
          </div>
        );
      };

      render(<RefTestComponent />);

      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));
      expect(selectors.control()).toHaveTextContent('Select with ref');

      await act(() =>
        userEvent.click(screen.getByRole('button', { name: /Set Value/i })),
      );
      expect(handleChange).toHaveBeenLastCalledWith('0');
      expect(selectors.control()).toHaveTextContent('Item 0');

      await act(() =>
        userEvent.click(screen.getByRole('button', { name: /Clear/i })),
      );
      expect(handleChange).toHaveBeenLastCalledWith('');
      expect(selectors.control()).toHaveTextContent('Select with ref');
    });

    it('should expose blur method via ref', async () => {
      const RefTestComponent = () => {
        const selectRef =
          useRef<SelectRef<unknown, boolean, GroupBase<unknown>>>(null);
        const [value, setValue] = useState<string>('');

        return (
          <div>
            <button onClick={() => selectRef.current?.focus()}>Focus</button>
            <button onClick={() => selectRef.current?.blur()}>Blur</button>
            <Select
              id="ref-test"
              value={value}
              onChange={(value) => setValue(value)}
              ref={selectRef}
              placeholder="Select with ref"
            >
              {simpleOptions}
            </Select>
          </div>
        );
      };

      render(<RefTestComponent />);

      await act(() =>
        userEvent.click(screen.getByRole('button', { name: /Focus/i })),
      );
      expect(selectors.select()).toHaveFocus();

      await act(() =>
        userEvent.click(screen.getByRole('button', { name: /Blur/i })),
      );
      expect(selectors.select()).not.toHaveFocus();
    });
  });
  describe('option groups', () => {
    const GroupedSelect = (props) => {
      const [value, setValue] = useState<string | null>(null);
      return (
        <Select value={value} onChange={setValue} {...props}>
          <Select.Group label="Europe">
            <Option value="paris">Paris</Option>
            <Option value="frankfurt">Frankfurt</Option>
          </Select.Group>
          <Select.Group label="North America">
            <Option value="oregon">Oregon</Option>
            <Option value="virginia" disabled>
              Virginia
            </Option>
          </Select.Group>
        </Select>
      );
    };

    const openMenu = async () => {
      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));
      const trigger = screen.getByRole('combobox');
      await act(() => userEvent.click(trigger));
    };

    const heading = (name: string) =>
      screen.getByText(name, { selector: '[role="presentation"]' });

    const describedGroup = (option: string) => {
      const id = selectors.option(option).getAttribute('aria-describedby');
      return id && document.getElementById(id)?.textContent;
    };

    const ManyGroups = () => {
      const [value, setValue] = useState<string>();
      return (
        <Select id="select" value={value} onChange={setValue}>
          {Array.from(new Array(5), (_, group) => (
            <Select.Group key={group} label={`Group ${group}`}>
              {Array.from(new Array(3), (_, item) => (
                <Option key={item} value={`${group}-${item}`}>
                  {`Item ${group}-${item}`}
                </Option>
              ))}
            </Select.Group>
          ))}
        </Select>
      );
    };

    it('shows each group heading above the options it heads', async () => {
      render(<GroupedSelect />);
      await openMenu();

      expect(heading('Europe')).toBeInTheDocument();
      expect(heading('North America')).toBeInTheDocument();
      expect(selectors.options().map((option) => option.textContent)).toEqual([
        'Paris',
        'Frankfurt',
        'Oregon',
        'Virginia',
      ]);
    });

    it('keeps a heading out of the options, so only a disabled option reads as unavailable', async () => {
      render(<GroupedSelect />);
      await openMenu();

      expect(selectors.options()).toHaveLength(4);
      expect(heading('Europe')).not.toHaveAttribute('aria-disabled');
      expect(selectors.option('Virginia')).toHaveAttribute(
        'aria-disabled',
        'true',
      );
    });

    it('describes each option with the name of its own group', async () => {
      render(<GroupedSelect />);
      await openMenu();

      expect(describedGroup('Paris')).toBe('Europe');
      expect(describedGroup('Oregon')).toBe('North America');
    });

    it('still describes an option whose heading the virtualised window dropped', async () => {
      render(<ManyGroups />);
      await openMenu();

      const rendered = screen.queryAllByRole('presentation');
      expect(rendered.length).toBeLessThan(5);
      selectors.options().forEach((option) => {
        const group = option.textContent?.slice('Item '.length, -2);
        expect(describedGroup(option.textContent || '')).toBe(`Group ${group}`);
      });
    });

    it('selects the first option, not the heading, on the first arrow down', async () => {
      render(<GroupedSelect />);
      await waitFor(() => screen.queryAllByRole('img', { hidden: true }));

      userEvent.tab();
      act(() => userEvent.keyboard('{ArrowDown}'));
      await act(() => userEvent.keyboard('{Enter}'));

      expect(selectors.control()).toHaveTextContent('Paris');
      await openMenu();
      expect(selectors.option('Paris')).toHaveAttribute(
        'aria-selected',
        'true',
      );
      expect(selectors.option('Frankfurt')).toHaveAttribute(
        'aria-selected',
        'false',
      );
    });

    it('gives every option its own row once the menu virtualises', async () => {
      render(<ManyGroups />);
      await openMenu();

      const virtualisedRows = document.querySelectorAll('.react-window-option');
      expect(virtualisedRows.length).toBeGreaterThan(0);
      expect(screen.getByRole('listbox')).toContainElement(
        virtualisedRows[0] as HTMLElement,
      );
      virtualisedRows.forEach((row) => {
        expect(
          row.querySelectorAll('[role="option"]').length,
        ).toBeLessThanOrEqual(1);
      });
    });

    it('keeps a group whole when its option values interleave with another group', async () => {
      const InterleavedValues = () => {
        const [value, setValue] = useState<string>();
        return (
          <Select id="select" value={value} onChange={setValue}>
            <Select.Group label="Alpha">
              <Option value="1">One</Option>
              <Option value="3">Three</Option>
            </Select.Group>
            <Select.Group label="Beta">
              <Option value="2">Two</Option>
            </Select.Group>
          </Select>
        );
      };
      render(<InterleavedValues />);
      await openMenu();

      expect(
        Array.from(document.querySelectorAll('[role="presentation"]')).map(
          (heading) => heading.textContent,
        ),
      ).toEqual(['Alpha', 'Beta']);
      expect(describedGroup('Three')).toBe('Alpha');
    });

    it('leaves a flat select without headings or descriptions', async () => {
      render(<SelectWrapper />);
      await openMenu();

      expect(document.querySelectorAll('[role="presentation"]')).toHaveLength(
        0,
      );
      expect(selectors.option('Item 0')).not.toHaveAttribute(
        'aria-describedby',
      );
    });
  });
});
