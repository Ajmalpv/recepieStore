const testimonials = require('../Models/testimonialsModel')


exports.AddtestimonialController = async (req, res) => {
    console.log("inside AddtestimonialController");

    const { name, email, message } = req.body

    try {

        const newFeedback = new testimonials({ name, email, message })
        await newFeedback.save()
        res.status(200).json(newFeedback)


    } catch (err) {
        res.status(500).json(err)

    }

}

// get 
exports.getAlltestimonialController = async (req, res) => {
    console.log("inside getAlltestimonialController");


    try {

        const getFeedback = await testimonials.find()
        res.status(200).json(getFeedback)


    } catch (err) {
        res.status(500).json(err)

    }

}

// status updated

exports.statusUpdateController = async (req, res) => {
    console.log("inside statusUpdatedController");
    const{id}=req.params
    const status=req.query.status
    try {
        const exitingstatus = await testimonials.findByIdAndUpdate({_id:id},{status},{new:true})
        console.log(exitingstatus);
        
        
        res.status(200).json(exitingstatus)
    }
     catch (err) {
        res.status(500).json(err)

    }
}

exports.getApprovedController = async (req, res) => {
    console.log("inside getApprovedController");
    
    try {
        const exitingstatus = await testimonials.find({status:"Approved"})
        console.log(exitingstatus);
        
        
        res.status(200).json(exitingstatus)
    }
     catch (err) {
        res.status(500).json(err)

    }
}