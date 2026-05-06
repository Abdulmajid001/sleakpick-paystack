import { eachDayOfInterval } from 'date-fns';
import {supabase}  from './supabase';
// import { notFound } from 'next/navigation';


export async function getRoom(id) {
  const { data, error } = await supabase
    .from('rooms')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error(error);
    // notFound();
    throw new Error('Room could not be loaded');

  }

  return data;
}

export const getRooms = async function () {
  const { data, error } = await supabase
    .from('rooms')
    .select('id, name,roomClass, maxCapacity, price, image')
    .order('name');

  if (error) {
    console.error(error);
    throw new Error('Rooms could not be loaded');
  }

  return data;
};



export async function getBookedDatesByRoomId(roomId) {
  let today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  today = today.toISOString();

  // Getting all bookings
  const { data, error } = await supabase
    .from('reservationsForRoom')
    .select('*')
    .eq('roomId', roomId)
    .or(`startDate.gte.${today},status.eq.checked-in`)

  if (error) {
    console.error(error);
    throw new Error('Reservations could not get loaded');
  }

  // Converting to actual dates to be displayed in the date picker
  const bookedDates = data
    .map((booking) => {
      return eachDayOfInterval({
        start: new Date(booking.startDate),
        end: new Date(booking.endDate),
      });
    })
    .flat();
  return bookedDates;
}

export async function getSettings() {
  const { data, error } = await supabase.from('settings')
  .select('*')
  .single();

  if (error) {
    console.error(error);
    throw new Error('Settings could not be loaded');
  }

  return data;
}

// Guests are uniquely identified by their email address
export async function getGuest(email) {
  const { data, error } = await supabase
    .from('guests')
    .select('*')
    .eq('gmail', email)
    .single();

    // if (error) {
    //   // console.error(error);
    //   throw new Error('Guest could not be created');
    //   // return false
    // }

  // No error here! We handle the possibility of no guest in the sign in callback
  return data;
}

/////////////
// CREATE NEW GUEST
export async function createGuest(newGuest) {
  const { data, error } = await supabase
  .from('guests')
  .insert([newGuest]);

  if (error) {
    // console.error(error);
    throw new Error('Guest could not be created');
    // return false
  }

  return data;
}

/////////////
// UPDATE

// The updatedFields is an object which should ONLY contain the updated data
export async function updateGuest(id, updatedFields) {
  const { data, error } = await supabase
    .from('guests')
    .update(updatedFields)
    .eq('id', id)
    // .select()
    // .single();

  if (error) {
    // console.error(error);
    throw new Error('Guest could not be updated');
  }
  // return data;
}



export async function getBookings(guestId) {
  const { data, error, count } = await supabase
    .from('reservations')
    // We actually also need data on the cabins as well. But let's ONLY take the data that we actually need, in order to reduce downloaded data.
    .select(
      'id, created_at, startDate, endDate, numNights, numGuests, totalPrice, guestId, roomId, rooms(name, image)'
    )
    .eq('guestId', guestId)
    .order('startDate');

  if (error) {
    console.error(error);
    throw new Error('Reservation could not get loaded');
  }

  return data;
}

/////////////
// DELETE

export async function deleteBooking(id) {
  const { error } = await supabase
  .from('reservations')
  .delete()
  .eq('id', id);

  if (error) throw new Error('Reservation could not be deleted');
  // return data;
}

export async function getBooking(id) {
  const { data, error, count } = await supabase
    .from('reservations')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    // console.error(error);
    throw new Error('Booking could not get loaded');
  }

  return data;
}

///////////////////////////
/////////////////////////////////
// edit the ones below ////////////////////////////
/////////////// ///// ///////

export async function getCabinPrice(id) {
  const { data, error } = await supabase
    .from('cabins')
    .select('regularPrice, discount')
    .eq('id', id)
    .single();

  if (error) {
    console.error(error);
    throw new Error('Could not get room price');

  }

  return data;
}


export async function updateBooking(id, updatedFields) {
  const { data, error } = await supabase
    .from('reservations')
    .update(updatedFields)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    // console.error(error);
    throw new Error('Booking could not be updated');
  }
  return data;
}

export async function createBooking(newBooking) {
  const { data, error } = await supabase
    .from('reservations')
    .insert([newBooking])
    // So that the newly created object gets returned!
    // .select()
    // .single();

  if (error) {
    // console.error(error);
    throw new Error('Booking could not be created');
  }

  // return data;
}


// export async function getBookedDatesByCabinId(cabinId) {
//   let today = new Date();
//   today.setUTCHours(0, 0, 0, 0);
//   today = today.toISOString();

//   // Getting all bookings
//   const { data, error } = await supabase
//     .from('bookings')
//     .select('*')
//     .eq('cabinId', cabinId)
//     .or(`startDate.gte.${today},status.eq.checked-in`);

//   if (error) {
//     console.error(error);
//     throw new Error('Bookings could not get loaded');
//   }

//   // Converting to actual dates to be displayed in the date picker
//   const bookedDates = data
//     .map((booking) => {
//       return eachDayOfInterval({
//         start: new Date(booking.startDate),
//         end: new Date(booking.endDate),
//       });
//     })
//     .flat();

//   return bookedDates;
// }

// export async function getSettings() {
//   const { data, error } = await supabase.from('settings').select('*').single();

//   if (error) {
//     console.error(error);
//     throw new Error('Settings could not be loaded');
//   }

//   return data;
// }

// export async function getCountries() {
//   try {
//     const res = await fetch(
//       'https://restcountries.com/v2/all?fields=name,flag'
//     );
//     const countries = await res.json();
//     return countries;
//   } catch {
//     throw new Error('Could not fetch countries');
//   }
// }





