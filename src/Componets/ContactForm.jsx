function ContactForm()
{
    return(
        <div className="container mt-5">
            <h3 className="text-center">If You Have Any Query
                .<br/>Please Contact US</h3>
                <p className="text-center">We’d love to hear from you! Whether you have a question, want to place a custom order, or just want to share your experience, we’re here for you.
                    Reach out to us for birthday cakes, event catering, or any special celebration treats.
                    Fill out the form below or connect with us through phone or email — our team will get back to you soon.
                    Visit our bakery to enjoy freshly baked goodness in person.
                    Your feedback and smiles keep us inspired to bake better every day!</p>
                    <div>
                        <form>
                            <div className="row">
                                <div className="col-lg-6">
                                    <div className="my-3">
                                        <input type="text " placeholder="Your Name" className="form-control"/>
                                    </div>
                                </div>
                                 <div className="col-lg-6">
                                    <div className="my-3">
                                        <input type="text " placeholder="Your Email" className="form-control"/>
                                    </div>
                                </div>
                                 
                                    <div className="my-3">
                                        <input type="text " placeholder="Subject" className="form-control"/>
                                    </div>
                                
                                    <div className="my-3">
                                        <textarea rows ="5" className="form-control" placeholder="Message">    
                                        </textarea>
                                    </div>
                                    <div className="my-3">
                                    <div class="d-grid gap-2 col-2 mx-auto">
                                         <button class="btn btn-primary" type="Submit">Send Message</button>
                                         </div>
                                         </div>
                                

                            </div>
                        </form>
                    </div>


        </div>
    )
}
export default ContactForm