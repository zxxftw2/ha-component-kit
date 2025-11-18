import {
  Column,
  Row,
  TimeCard,
  WeatherCard,
  ButtonCard,
  Group,
  SidebarCard,
  EntitiesCard,
  EntitiesCardRow,
  ClimateCard,
  MediaPlayerCard,
  SensorCard,
  FabCard,
  TriggerCard,
  VacuumCard,
  CameraCard,
  ButtonBar,
  ButtonBarButton,
  ButtonGroup,
  ButtonGroupButton,
  FamilyCard,
  PersonCard,
  AlarmCard,
  CalendarCard,
  GarbageCollectionCard,
  useBreakpoint,
} from '@hakit/components';
import { useHass } from "@hakit/core";
import { useMemo } from 'react';

/**
 * Modern Dashboard Component with excellent UI/UX
 *
 * Features:
 * - Responsive sidebar navigation
 * - Organized sections with clear hierarchy
 * - Smooth animations and transitions
 * - Adaptive layouts for all screen sizes
 * - Entity-driven content
 */
function Dashboard() {
  const { getAllEntities } = useHass.getState().helpers;
  const device = useBreakpoint();
  const entities = useMemo(() => getAllEntities(), []);

  // Organize entities by domain for smart grouping
  const entityGroups = useMemo(() => {
    const groups: Record<string, string[]> = {
      light: [],
      switch: [],
      sensor: [],
      climate: [],
      media_player: [],
      camera: [],
      vacuum: [],
      cover: [],
      scene: [],
      person: [],
      alarm_control_panel: [],
      weather: [],
      binary_sensor: [],
    };

    Object.keys(entities).forEach(entityId => {
      const domain = entityId.split('.')[0];
      if (groups[domain]) {
        groups[domain].push(entityId);
      }
    });

    return groups;
  }, [entities]);

  // Check if we're on a small screen
  const isSmallScreen = device.xxs || device.xs;

  return (
    <Row fullWidth fullHeight wrap="nowrap" alignItems="stretch" style={{ overflow: 'hidden' }}>
      {/* Sidebar Navigation */}
      <SidebarCard
        startOpen={!isSmallScreen}
        weatherCardProps={
          entityGroups.weather.length > 0 ? {
            entity: entityGroups.weather[0],
          } : undefined
        }
      />

      {/* Main Content Area */}
      <Column
        fullWidth
        gap="1.5rem"
        wrap="nowrap"
        justifyContent="flex-start"
        style={{
          padding: isSmallScreen ? '1rem' : '2rem',
          overflowY: 'auto',
          background: 'var(--ha-background)',
        }}
      >
        {/* Hero Section - Time & Quick Stats */}
        <Group
          title="Dashboard Overview"
          layout="row"
          justifyContent="flex-start"
          alignItems="stretch"
          style={{
            background: 'linear-gradient(135deg, var(--ha-S50) 0%, var(--ha-S100) 100%)',
            borderRadius: '16px',
            padding: '1rem',
          }}
        >
          <TimeCard
            xxs={12}
            sm={6}
            md={4}
            style={{
              background: 'var(--ha-card-background)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            }}
          />
          {entityGroups.weather.length > 0 && (
            <WeatherCard
              entity={entityGroups.weather[0]}
              xxs={12}
              sm={6}
              md={4}
              style={{
                background: 'var(--ha-card-background)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              }}
            />
          )}
          <SensorCard
            entity={Object.keys(entities)[0] || 'sensor.time'}
            xxs={12}
            sm={6}
            md={4}
            style={{
              background: 'var(--ha-card-background)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            }}
          />
        </Group>

        {/* Quick Actions Section */}
        {(entityGroups.light.length > 0 || entityGroups.switch.length > 0) && (
          <Group
            title="Quick Actions"
            description="Control your most-used devices"
            justifyContent="flex-start"
            alignItems="stretch"
          >
            {entityGroups.light.slice(0, 4).map((entity, idx) => (
              <ButtonCard
                key={entity}
                entity={entity}
                service="toggle"
                xxs={6}
                sm={6}
                md={4}
                lg={3}
                style={{
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  ':hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 16px rgba(0,0,0,0.15)',
                  }
                }}
              />
            ))}
            {entityGroups.switch.slice(0, 4).map((entity) => (
              <ButtonCard
                key={entity}
                entity={entity}
                service="toggle"
                xxs={6}
                sm={6}
                md={4}
                lg={3}
              />
            ))}
          </Group>
        )}

        {/* Climate Control Section */}
        {entityGroups.climate.length > 0 && (
          <Group
            title="Climate Control"
            description="Manage your home temperature and comfort"
            layout="row"
            justifyContent="flex-start"
            alignItems="stretch"
          >
            {entityGroups.climate.slice(0, 3).map((entity) => (
              <ClimateCard
                key={entity}
                entity={entity}
                xxs={12}
                sm={6}
                md={4}
                layoutType="slim-vertical"
              />
            ))}
          </Group>
        )}

        {/* Media & Entertainment */}
        {entityGroups.media_player.length > 0 && (
          <Row fullWidth gap="1.5rem" justifyContent="flex-start" alignItems="stretch">
            <Group
              title="Media & Entertainment"
              description="Control your media devices"
              xxs={12}
              md={6}
              justifyContent="flex-start"
              alignItems="stretch"
            >
              {entityGroups.media_player.slice(0, 2).map((entity) => (
                <MediaPlayerCard
                  key={entity}
                  entity={entity}
                  layout="default"
                />
              ))}
            </Group>

            {/* System Information */}
            {entityGroups.sensor.length > 0 && (
              <Group
                title="System Information"
                description="Monitor your system status"
                xxs={12}
                md={6}
                justifyContent="flex-start"
                alignItems="stretch"
              >
                <EntitiesCard includeLastUpdated>
                  {entityGroups.sensor.slice(0, 5).map((entity) => (
                    <EntitiesCardRow key={entity} entity={entity} />
                  ))}
                </EntitiesCard>
              </Group>
            )}
          </Row>
        )}

        {/* Cameras & Security */}
        <Row fullWidth gap="1.5rem" justifyContent="flex-start" alignItems="stretch">
          {entityGroups.camera.length > 0 && (
            <Group
              title="Cameras"
              description="Monitor your security cameras"
              xxs={12}
              md={entityGroups.alarm_control_panel.length > 0 ? 8 : 12}
              justifyContent="flex-start"
              alignItems="stretch"
            >
              {entityGroups.camera.slice(0, 2).map((entity) => (
                <CameraCard
                  key={entity}
                  entity={entity}
                  xxs={12}
                  md={6}
                  headerSensors={
                    entityGroups.binary_sensor.slice(0, 2).map((sensor, idx) => (
                      <ButtonBarButton key={sensor} entity={sensor} />
                    ))
                  }
                />
              ))}
            </Group>
          )}

          {entityGroups.alarm_control_panel.length > 0 && (
            <Group
              title="Security"
              description="Arm/disarm your alarm system"
              xxs={12}
              md={4}
              justifyContent="flex-start"
              alignItems="stretch"
            >
              <AlarmCard
                entity={entityGroups.alarm_control_panel[0]}
                defaultCode={1234}
              />
            </Group>
          )}
        </Row>

        {/* Automation & Scenes */}
        {(entityGroups.scene.length > 0 || entityGroups.vacuum.length > 0) && (
          <Group
            title="Automation & Scenes"
            description="Quick scene activation and vacuum control"
            justifyContent="flex-start"
            alignItems="stretch"
          >
            {entityGroups.scene.slice(0, 4).map((entity) => (
              <TriggerCard
                key={entity}
                entity={entity}
                xxs={6}
                sm={4}
                md={3}
              />
            ))}
            {entityGroups.vacuum.slice(0, 2).map((entity) => (
              <VacuumCard
                key={entity}
                entity={entity}
                xxs={12}
                sm={6}
                md={6}
              />
            ))}
          </Group>
        )}

        {/* Family & Presence */}
        {entityGroups.person.length > 0 && (
          <Group
            title="Family & Presence"
            description="Track who's home"
            justifyContent="flex-start"
            alignItems="stretch"
          >
            <FamilyCard title="Family Members" xxs={12}>
              {entityGroups.person.slice(0, 4).map((entity) => (
                <PersonCard key={entity} entity={entity} />
              ))}
            </FamilyCard>
          </Group>
        )}

        {/* Advanced Controls */}
        {entityGroups.light.length > 3 && (
          <Group
            title="Advanced Controls"
            description="Grouped controls and quick toggles"
            justifyContent="flex-start"
            alignItems="stretch"
          >
            <Row gap="1rem" fullWidth>
              <ButtonBar layoutType="default">
                {entityGroups.light.slice(0, 5).map((entity) => (
                  <ButtonBarButton key={entity} entity={entity} />
                ))}
              </ButtonBar>
            </Row>
            <Row gap="1rem" fullWidth>
              <ButtonGroup orientation="horizontal" thickness={45}>
                {entityGroups.switch.slice(0, 4).map((entity) => (
                  <ButtonGroupButton
                    key={entity}
                    entity={entity}
                    service="toggle"
                  />
                ))}
              </ButtonGroup>
            </Row>
            <Row gap="1rem" fullWidth justifyContent="flex-start">
              {entityGroups.light.slice(0, 6).map((entity) => (
                <FabCard
                  key={entity}
                  entity={entity}
                  service="toggle"
                />
              ))}
            </Row>
          </Group>
        )}

        {/* Calendar & Schedule */}
        <Group
          title="Calendar & Schedule"
          description="Your upcoming events and tasks"
          justifyContent="flex-start"
          alignItems="stretch"
        >
          <CalendarCard xxs={12} md={8} />
          <GarbageCollectionCard
            xxs={12}
            md={4}
            description="Weekly collection schedule"
            schedules={[
              {
                day: "Thursday",
                frequency: "weekly",
                weeks: [
                  [
                    { color: "#b62525", name: "General Waste" },
                    { color: "#009b00", name: "Garden Waste" },
                  ],
                  [
                    { color: "#b62525", name: "General Waste" },
                    { color: "#c8c804", name: "Recycling" },
                  ],
                ],
              },
            ]}
          />
        </Group>

        {/* Footer Info */}
        <div style={{
          padding: '1.5rem',
          textAlign: 'center',
          color: 'var(--ha-500)',
          fontSize: '0.9rem',
          borderTop: '1px solid var(--ha-200)',
          marginTop: '2rem',
        }}>
          <p style={{ margin: '0.5rem 0' }}>
            Connected to Home Assistant • <strong>{Object.keys(entities).length}</strong> entities available
          </p>
          <p style={{ margin: '0.5rem 0', fontSize: '0.8rem', color: 'var(--ha-400)' }}>
            Dashboard powered by @hakit/components
          </p>
        </div>
      </Column>
    </Row>
  );
}

export default Dashboard;
