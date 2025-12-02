import Lectura from "../models/lecturas.js";

const getLectura = async (req, res) => {
  try {
    const lecturas = await Lectura.find().populate("userid");
    res.json({ lecturas });
  } catch (error) {
    res.status(400).json({ error });
  }
};

const postLectura = async (req, res) => {
  try {
    const { userid, descripcion } = req.body;

    const lectura = new Lectura({
      userid,
      descripcion,
    });

    await lectura.save();

    res.json({ lectura, msg: "Lectura creada correctamente" });
  } catch (error) {
    res.status(400).json({ error });
  }
};

const putLectura = async (req, res) => {
  try {
    const { descripcion } = req.body;
    const { id } = req.params;

    await Lectura.findByIdAndUpdate(id, { descripcion });

    res.json({ msg: "Lectura modificada correctamente" });
  } catch (error) {
    res.status(400).json({ error });
  }
};

const deleteLectura = async (req, res) => {
  try {
    const { id } = req.params;

    await Lectura.findByIdAndDelete(id);

    res.json({ msg: "Lectura eliminada correctamente" });
  } catch (error) {
    res.status(400).json({ error });
  }
};

export { getLectura, postLectura, putLectura, deleteLectura };
