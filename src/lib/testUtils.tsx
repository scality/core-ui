import { coreUIAvailableThemes } from './style/theme';
import { CoreUiThemeProvider } from './components/coreuithemeprovider/CoreUiThemeProvider';

export const getWrapper = () => {
  const Wrapper = ({ children }: { children: React.ReactNode }) => {
    return (
      <CoreUiThemeProvider theme={coreUIAvailableThemes.darkRebrand}>
        {children}
      </CoreUiThemeProvider>
    );
  };

  return { Wrapper: Wrapper };
};
