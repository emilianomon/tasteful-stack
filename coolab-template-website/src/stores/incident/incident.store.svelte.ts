import { Store } from '@self/abstractions';
import { incidents } from '@self/consts';

export type Incident = typeof incidents[number];

export type IncidentEvent = Incident['events'][number];

export type IncidentEventType = IncidentEvent['type'];

export type IncidentType = Incident['type'];

export type ServiceFeature = Incident['affectedFeatures'][number];

type IncidentState = {
  incidents: typeof incidents;
};

const incidentTypeRanks = {
  critical: 3,
  info: 1,
  warning: 2,
} satisfies Record<IncidentType, number>;

class IncidentStore extends Store<IncidentState> {

  public constructor() {
    super({
      incidents,
    });
  }

  public get currentStatusType() {
    return this.worstActiveIncident?.type;
  }

  public get incidents() {
    return this.state.incidents;
  }

  public get worstActiveIncident() {
    return this.incidents.reduce((current: Incident | undefined, next) => this.resolveHigherActiveSeverityIncident(current, next), undefined);
  }

  public isIncidentActive(incident: Incident) {
    return this.resolveLatestIncidentEvent(incident)?.type !== 'resolved';
  }

  public resolveHigherSeverityIncident(current: Incident | undefined, next: Incident) {
    if(!current) {
      return next;
    }

    if(incidentTypeRanks[next.type] > incidentTypeRanks[current.type]) {
      return next;
    }

    return current;
  }

  public resolveLatestIncidentEvent(incident: Incident) {
    return incident.events[incident.events.length - 1];
  }

  private resolveHigherActiveSeverityIncident(current: Incident | undefined, next: Incident) {
    if(!this.isIncidentActive(next)) {
      return current;
    }

    return this.resolveHigherSeverityIncident(current, next);
  }
}

const store = new IncidentStore();

export { store as IncidentStore };
