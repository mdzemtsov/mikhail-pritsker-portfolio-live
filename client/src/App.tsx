import { Route, Router, Switch } from "wouter";
import Layout from "./components/site/Layout";
import { visibleNotes } from "./content/field-notes";
import Home from "./pages/Home";
import WorkTempo from "./pages/WorkTempo";
import WorkFoxRidge from "./pages/WorkFoxRidge";
import WorkLand from "./pages/WorkLand";
import NoteLeaseWorth from "./pages/NoteLeaseWorth";
import NotFound from "./pages/NotFound";

function Routes() {
  return (
    <Layout hasNotes={visibleNotes().length > 0}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/work/tempo" component={WorkTempo} />
        <Route path="/work/foxridge" component={WorkFoxRidge} />
        <Route path="/work/land" component={WorkLand} />
        <Route path="/notes/what-is-the-lease-worth" component={NoteLeaseWorth} />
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
