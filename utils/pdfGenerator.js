const PDFDocument = require('pdfkit');
const QRCode = require('qrcode'); // ✅ Add this
// const fs = require('fs'); // not needed if saving to DB

// PDF generator returns a Buffer suitable for DB storage
async function generateTicketBuffer(ticketData) {
  return new Promise(async (resolve, reject) => { // ✅ make this async
    try {
      const doc = new PDFDocument();
      const buffers = [];

      // Collect PDF data chunks in memory
      doc.on('data', buffers.push.bind(buffers));
      doc.on('end', () => {
        const pdfBuffer = Buffer.concat(buffers);
        resolve(pdfBuffer); // ✅ Buffer ready to save in MongoDB
      });

      // Title
      doc.fontSize(20).text('🎬 Movie Ticket', { align: 'center' });
      doc.moveDown();

      // Ticket Details
      doc.fontSize(12).text(`Booking ID: ${ticketData._id}`);
      doc.text(`Movie: ${ticketData.movieId.name}`);
      doc.text(`Show Time: ${ticketData.timing}`);
      if (ticketData.seats && ticketData.seats.length > 0) {
        doc.text(`Seats: ${ticketData.seats.join(', ')}`);
      }
      doc.moveDown();

      // ✅ Generate QR Code properly with await
      const qrImage = await QRCode.toDataURL(ticketData._id.toString());
      doc.image(qrImage, { fit: [150, 150], align: 'center' });

      // Finalize PDF
      doc.end();
    } catch (err) {
      reject(err);
    }
  });
}

module.exports = generateTicketBuffer;