import data from './destinations.json';
export type Destination = (typeof data)[number];
export const destinations: Destination[] = data;
export function findDestination(id: string) {return destinations.find((item) => item.id === id);}
export function distanceKm(a: Destination,b: Destination) {
 const radians=(n:number)=>n*Math.PI/180;
 const dLat=radians(b.lat-a.lat),dLng=radians(b.lng-a.lng);
 const x=Math.sin(dLat/2)**2+Math.cos(radians(a.lat))*Math.cos(radians(b.lat))*Math.sin(dLng/2)**2;
 return Math.round(6371*2*Math.atan2(Math.sqrt(x),Math.sqrt(1-x)));
}
