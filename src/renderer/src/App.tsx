import { AppLayout } from './layouts/general-layout';
import { AppRouter } from './router/AppRouter';

function App(): React.JSX.Element {
  return (
    <AppLayout>
      <AppRouter />
    </AppLayout>
  );
}

export default App;
