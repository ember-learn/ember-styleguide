import { pageTitle } from 'ember-page-title';
import RouteTemplate from 'ember-route-template';

/**
 * Ember.js below 6.3 needs the wrapper to use a component as a route template.
 */
export default RouteTemplate(
  <template>
    {{pageTitle "Basic"}}

    <h1>Basicy</h1>
    {{outlet}}
  </template>,
);
