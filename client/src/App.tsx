import { Route, Router, Switch } from "wouter";
import Layout from "./components/site/Layout";
import { visibleNotes } from "./content/field-notes";
import Home from "./pages/Home";
import NoteAdBuy from "./pages/NoteAdBuy";
import { ALIASES, AutoRedirect } from "./pages/Aliases";
import NotFound from "./pages/NotFound";

function Routes() {
  return (
    <Layout hasNotes={visibleNotes().length > 0}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/sessions">
          <AutoRedirect to="/#work-with-me" />
        </Route>
        <Route path="/sessions/thanks">
          <AutoRedirect to="/" />
        </Route>
        <Route path="/notes/how-many-apartments-does-a-3000-ad-buy" component={NoteAdBuy} />
        {Object.entries(ALIASES).map(([from, to]) => (
          <Route key={from} path={from}>
            <AutoRedirect to={to} />
          </Route>
        ))}
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

export default function App({ ssrPath }: { ssrPath?: string }) {
  if (ssrPath) {
    return (
      <Router ssrPath={ssrPath}>
        <Routes />
      </Router>
    );
  }
  return (
    <Router>
      <Routes />
    </Router>
  );
}
