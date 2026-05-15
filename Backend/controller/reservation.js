
import { reservation } from "../models/reservationSchema.js";
import ErrorHandler from "../error/error.js";

export const sendReservation = async (req, res, next) => {
  try {
    console.log("REQ BODY =====>", req.body);

    const { firstName, lastName, email, phone, date, time } = req.body;

    if (!firstName || !lastName || !email || !phone || !date || !time) {
      return next(
        new ErrorHandler("Please fill the full reservation form!", 400)
      );
    }

    await reservation.create({
      firstName,
      lastName,
      email,
      phone,
      date,
      time,
    });

    return res.status(200).json({
      success: true,
      message: "Reservation Sent Successfully!",
    });
  } catch (error) {
    console.log("🔥 DATABASE ERROR:", error.message);
    next(error);
  }
};
