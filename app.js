/* ============================================
   RADIOSOTYPE Application Logic
   MAT KAI STUDIOS
   ============================================ */

(function () {
  'use strict';

  // ---------- Constants & State ----------
  const STORAGE_KEY = 'radiosotype_data_v1';
  const ADMIN_KEY = 'radiosotype-admin'; // demo only

  const viewTitles = {
    home: 'Home',
    lab: 'Invention Lab',
    academy: 'Science Academy',
    energy: 'Energy Intelligence',
    hub: 'Technology Hub',
    admin: 'Administration'
  };

  let state = {
    projects: [],
    announcements: [],
    isAdmin: false,
    currentView: 'home',
    charts: { consumption: null, solar: null }
  };

  // ---------- MK-IPS Featured Content ----------
  const mkipsContent = {
    overview: `
      <p>The <strong>MAT KAI Independent Power System (MK-IPS)</strong> is an independent electrical energy storage and management system designed to provide reliable power without depending directly on the national electricity grid.</p>
      <div class="principle-box">
        <strong>Design Goal</strong>
        Deliver a modular, maintainable energy platform suitable for research, demonstration and eventual field deployment in environments where grid reliability is limited.
      </div>
      <p>Current status: <span class="badge badge-amber">Prototype Development</span></p>
      <ul>
        <li>Battery storage core with charge / discharge management</li>
        <li>Solar input pathway</li>
        <li>Local monitoring and logging (software layer)</li>
        <li>Modular component architecture for future expansion</li>
      </ul>
    `,
    design: `
      <h3>System Architecture</h3>
      <p>MK-IPS follows a layered design:</p>
      <ol>
        <li><strong>Generation layer</strong> — solar array input (expandable to other sources)</li>
        <li><strong>Storage layer</strong> — battery bank with BMS considerations</li>
        <li><strong>Conversion layer</strong> — DC bus and inverter stage (planned)</li>
        <li><strong>Control layer</strong> — monitoring, protection and logging</li>
        <li><strong>Application layer</strong> — RADIOSOTYPE Energy Intelligence interface</li>
      </ol>
      <div class="principle-box">
        <strong>Design Principle</strong>
        Prefer discrete, replaceable modules over tightly integrated black-box systems to support education, repair and iterative improvement.
      </div>
    `,
    components: `
      <h3>Component List (Prototype)</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Component</th><th>Role</th><th>Notes</th></tr></thead>
          <tbody>
            <tr><td>Battery Bank</td><td>Energy storage</td><td>48V nominal class (prototype target)</td></tr>
            <tr><td>Charge Controller</td><td>Solar charge management</td><td>MPPT preferred</td></tr>
            <tr><td>BMS</td><td>Cell protection & balance</td><td>Critical safety layer</td></tr>
            <tr><td>DC Bus / Distribution</td><td>Power distribution</td><td>Fused paths</td></tr>
            <tr><td>Monitoring Board</td><td>Voltage, current, status</td><td>Future microcontroller link</td></tr>
            <tr><td>Enclosure</td><td>Mechanical protection</td><td>Ventilation & access</td></tr>
          </tbody>
        </table>
      </div>
      <p class="text-sm text-muted mt-1">Exact part numbers and suppliers are recorded in private lab notes and are not published here.</p>
    `,
    research: `
      <h3>Research Notes</h3>
      <p>Key research themes for MK-IPS:</p>
      <ul>
        <li>Depth-of-discharge vs cycle life trade-offs for the chosen chemistry</li>
        <li>Charge controller efficiency under partial shading conditions</li>
        <li>Local energy accounting and simple predictive runtime models</li>
        <li>Safe isolation and maintenance procedures</li>
        <li>Software–hardware interface design for future sensor integration</li>
      </ul>
      <div class="principle-box">
        <strong>Method</strong>
        Document assumptions, measurement methods
... 
