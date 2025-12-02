import mongoose from "mongoose";

const lectura = new mongoose.Schema({
  userid: { type: mongoose.Schema.Types.ObjectId, ref: "Usuario" },
  fecha: { type: Date, default: Date.now },
  descripcion: { type: String, require: true },
});

export default mongoose.model("Lectura", lectura);
