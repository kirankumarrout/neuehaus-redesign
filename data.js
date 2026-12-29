/* All project images are from the existing Neuehaus website. */
export const NH = {
 gallery: [
  {file:'5-1',title:'The entrance façade',category:'Architecture',caption:'The entrance façade — The Affluence'},
  {file:'mres-cmp',title:'Brick and balconies',category:'Architecture',project:'Portfolio study',caption:'Brick and balconies — Residential study'},
  {file:'11-1',title:'The garden terrace',category:'Architecture',caption:'The garden terrace — The Affluence'},
  {file:'13',title:'A path through the lawn',category:'Architecture',caption:'A path through the lawn — The Affluence'},
  {file:'6-1',title:'The villa from above',category:'Architecture',caption:'The villa from above — The Affluence'},
  {file:'7-2',title:'The courtyard garden',category:'Architecture',caption:'The courtyard garden — The Affluence'},
  {file:'af1',title:'The Affluence',category:'Architecture',caption:'The Affluence — Street view'},
  {file:'int-1b',title:'The sitting room',category:'Interiors',caption:'The sitting room — The Affluence'},
  {file:'int-1a',title:'Timber and light',category:'Interiors',caption:'Timber and light — The Affluence'},
  {file:'int-1',title:'The living room',category:'Interiors',caption:'The living room — The Affluence'}
 ],
 services:[
  {slug:'architecture',title:'Architecture',number:'01',text:'We plan rooms around daylight, privacy and the route from the street to the front door. Plans and sections show how those choices work together.',image:'5-1'},
  {slug:'interiors',title:'Interiors',number:'02',text:'We design the rooms you touch every day, from the height of a shelf to the way a timber panel meets stone.',image:'int-1a'},
  {slug:'engineering',title:'Engineering and Structures',number:'03',text:'We coordinate spans, columns and service routes early, so a terrace can stay open and a ceiling can stay clear.',image:'11-1'},
  {slug:'landscape',title:'Urban and Landscapes',number:'04',text:'We use planting, shade and paving to connect the street, the entrance and the garden.',image:'7-2'}
 ],
 furniture:{slug:'furniture',title:'Furniture and Product Design',text:'We design furniture and everyday objects for the rooms they belong in. We test the height of a table against the seat beside it and the depth of a shelf against what it needs to hold.',image:'int-1b'}
};

// The first view in each set is the square cover. Full views retain their original framing.
export const architecturePath='/expertise/architecture/';
export const projects=[
 {slug:'luxe-den',name:'The Luxe Den',views:[
  'Front elevation at dusk, with light reflecting on the street',
  'Corner view of the illuminated stone façade'
 ]},
 {slug:'jagamara',name:'Jagamara',views:[
  'Balconies and an arched window in daylight',
  'Balconies and entrance illuminated at night'
 ]},
 {slug:'ambika-palace',name:'Ambika Palace, Jajpur',views:[
  'Covered arrival court beside the columned entrance',
  'Front elevation across the lawn',
  'Close view of the portico and its columns',
  'Corner view of the entrance and side wing',
  'Side elevation across the lawn',
  'Two rows of arched windows along the side wing',
  'Temple and approach path seen across the lawn',
  'Overhead view of the temple roof and paved path',
  'Temple entrance from the centre of the approach'
 ]},
 {slug:'bdres',name:'BDRES',views:[
  'Street elevation with recessed balconies and a patterned screen',
  'Corner elevation with a timber gate and roof terrace'
 ]},
 {slug:'patrapada',name:'Patrapada',views:[
  'Commercial building with a glazed corner and recessed entrance',
  'Approach along the glazed frontage',
  'Wide view of the building and forecourt'
 ]}
];
export const projectURL=p=>architecturePath+'?project='+p.slug;
export const coverFile=p=>p.slug+'-1';
