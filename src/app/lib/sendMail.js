'use server'

import nodemailer from 'nodemailer';

export async function sendMail(formData) {
    const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        auth: {
            // user: process.env.GMAIL_USER,
            // pass: process.env.GMAIL_PASS
        }
    })

    try {
        await transporter.sendMail({
            // from: process.env.GMAIL_USER,
            to: 'siteappcreators@gmail.com', // Replace with your desired recipient email
            subject: `Nieuw formulier ingevuld: ${formData.subject}`,
            text: `
            Voornaam: ${formData.firstName}
            Familienaam: ${formData.surName}
            E-mail: ${formData.email}
            Telefoonnummer: ${formData.phone && formData.phone.trim() !== '' ? formData.phone : 'Geen telefoonnummer beschikbaar'},
            Bericht: ${formData.message}
            `,
            replyTo: formData.email
        })
        return { success: true, message: 'Email sent successfully!' };
    } catch (error) {
        return { success: false, message: 'Failed to send email.' }
    }
}