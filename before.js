// import { serve } from "@hono/node-server";
// import { Hono } from "hono";

// const app = new Hono();

// serve(app);

// app.get("/", (c) => c.text("Hello Hono! server siap menerima data."));

// app.post("/daftar", async (c) => {
//     //mengambil data body dari request (misal format json)
//     const body = await c.req.json();

//     //cek di terminal, data apa yang dikirim user?
//     console.log('data yang masuk:', body);

//     return c.json({message: 'data diterima (tapi belum dicek)'})
// })

// function isNameValid(nama){
//     //jika nama tidak ada, atau string kosong
//     if (!nama || nama.trim() === '') return false;
//     //jika nama kependekan (misal cuma 2 huruf)
//     if (nama.length < 3) return false;
//     return true;
// }


// function isEmailValid(email){
//     if (!email) return false;
// //harus ada karakter '@'
//     if (!email.includes('@')) return false;
//     return true;
// }

// app.post('/daftar-basic', async (c) => {
//     const body = await c.req.json();
//     const nama = body.nama;
//     const email = body.email;
    
//     //validasi Manual
//     //1. cek apakah nama ada?
//     if (!isNameValid(nama)) return c.json({error: 'nama wajib diisi!'}, 400);

//     //2. cek apakah email ada?
//     if (!isEmailValid(email)) return c.json({error: 'email wajib diisi!'}, 400);

//     //jika lolos semua if di atas:
//     return c.json({message: 'pendaftaran berhasil', data: body})
// })

// const port = 3445;

// console.log(`Running at http://localhost:${port}`);

// serve({ fetch: app.fetch, port });
