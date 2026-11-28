// App.jsx
// The root component. It only hands off to the route manager.
// As the app grows, global providers (such as auth) will wrap around here.

import AppRoutes from './routes/AppRoutes';

function App() {
  return <AppRoutes />;
}

export default App;