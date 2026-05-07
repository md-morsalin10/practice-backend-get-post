"use client";
import { Envelope } from "@gravity-ui/icons";
import { Button, Input, Label, Modal as ModalSection, Surface, TextField } from "@heroui/react";
import { useRouter } from "next/navigation";


const ModalPage = () => {
    const router = useRouter()
    const onSubmit = async (e) =>{
        e.preventDefault();

        const formData = new FormData(e.target);
        const newUsers = Object.fromEntries(formData.entries());

        console.log(newUsers, "new users");

        // send users to the server
      const req = await  fetch("http://localhost:8000/users", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body:JSON.stringify(newUsers)
        })

        const res =await req.json();
        console.log(res ,"created users");

        if(res.success){
            alert(res.message);
            router.refresh()
        }
        
        

    }
    return (
        <div>
            <ModalSection>
                <Button variant="secondary">Add New Users</Button>
                <ModalSection.Backdrop>
                    <ModalSection.Container placement="auto">
                        <ModalSection.Dialog className="sm:max-w-md">
                            <ModalSection.CloseTrigger />
                            <ModalSection.Header>
                                <ModalSection.Icon className="bg-accent-soft text-accent-soft-foreground">
                                    <Envelope className="size-5" />
                                </ModalSection.Icon>
                                <ModalSection.Heading>Add Users</ModalSection.Heading>
                            </ModalSection.Header>
                            <ModalSection.Body className="p-6">
                                <Surface variant="default">
                                    <form onSubmit={onSubmit} className="flex flex-col gap-4">
                                        <TextField className="w-full" name="name" type="text">
                                            <Label>Name</Label>
                                            <Input name="name" placeholder="Enter your name" />
                                        </TextField>
                                        <TextField className="w-full" name="email" type="email">
                                            <Label>Email</Label>
                                            <Input name="email" placeholder="Enter your email" />
                                        </TextField>


                                        <ModalSection.Footer>
                                            <Button slot="close" variant="secondary">
                                                Cancel
                                            </Button>
                                            <Button type="submit" slot="close">Submit</Button>

                                        </ModalSection.Footer>
                                    </form>
                                </Surface>
                            </ModalSection.Body>

                        </ModalSection.Dialog>
                    </ModalSection.Container>
                </ModalSection.Backdrop>
            </ModalSection>
        </div>
    );
};

export default ModalPage;