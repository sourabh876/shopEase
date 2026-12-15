import PDFDocument from 'pdfkit'

export function generateInvoicePdf(order) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4',
      margin: 50
    })

    const chunks = []

    doc.on('data', chunk => {
      chunks.push(chunk)
    })

    doc.on('end', () => {
      resolve(Buffer.concat(chunks))
    })

    doc.on('error', reject)

    const formatMoney = amount =>
      `INR ${Number(amount).toFixed(2)}`

    // Invoice heading
    doc
      .fontSize(24)
      .font('Helvetica-Bold')
      .text('ShopEase', { align: 'center' })

    doc
      .fontSize(10)
      .font('Helvetica')
      .text('Order Invoice', { align: 'center' })

    doc.moveDown(2)

    // Invoice information
    doc.fontSize(11)

    doc.text(`Invoice No: INV-${order._id}`)
    doc.text(`Order ID: ${order._id}`)
    doc.text(
      `Order Date: ${new Date(order.createdAt).toLocaleDateString('en-IN')}`
    )
    doc.text(
      `Order Time: ${new Date(order.createdAt).toLocaleTimeString("en-IN")}`
    )

    doc.moveDown()

    // Customer information
    doc.font('Helvetica-Bold').text('Shipping Details')
    doc.font('Helvetica')

    doc.text(`Name: ${order.shippingAddress.name}`)
    doc.text(`Email: ${order.shippingAddress.email}`)
    doc.text(`Phone: ${order.shippingAddress.phone}`)
    doc.text(`Address: ${order.shippingAddress.address}`)
    doc.text(`Pincode: ${order.shippingAddress.pincode}`)

    doc.moveDown(2)

    // Product heading
    doc.font('Helvetica-Bold')
    doc.text('Order Items')
    doc.moveDown()

    // Table headings
    const startY = doc.y

    doc.text('Product', 50, startY)
    doc.text('Qty', 300, startY)
    doc.text('Price', 350, startY)
    doc.text('Total', 440, startY)

    doc.moveDown()
    doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke()

    // Product rows
    doc.font('Helvetica')

    order.items.forEach(item => {
      const y = doc.y + 10

      doc.text(item.name, 50, y, { width: 230 })
      doc.text(String(item.quantity), 300, y)
      doc.text(formatMoney(item.price), 350, y)
      doc.text(formatMoney(item.lineTotal), 440, y)

      doc.moveDown(2)
    })

    doc.moveDown()

    // Price summary
    doc.font('Helvetica-Bold')

    doc.text(`Subtotal: ${formatMoney(order.subtotal)}`, {
      align: 'right',
      width:100
    })

    doc.text(`Shipping: ${formatMoney(order.shippingFee)}`, {
      align: 'right',
      width:100
    })

    doc.fontSize(14).text(
      `Grand Total: ${formatMoney(order.totalAmount)}`,
      { align: 'right',
      width:100 }
    )

    doc.moveDown(2)

    doc.fontSize(10).font('Helvetica')
    doc.text(`Payment Method: ${order.paymentMethod}`)
    doc.text(`Payment Status: ${order.paymentStatus}`)
    doc.text(`Order Status: ${order.orderStatus}`)

    doc.moveDown(3)

    doc.text('Thank you for shopping with ShopEase!', {
      align: 'center'
    })

    doc.end()
  })
}