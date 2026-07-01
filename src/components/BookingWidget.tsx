import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Users, MapPin } from "lucide-react";

const BookingWidget = () => {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1");
  const [suiteType, setSuiteType] = useState("");

  const handleBooking = () => {
    // Handle booking logic here
    console.log("Booking details:", { checkIn, checkOut, guests, suiteType });
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-luxury">
      <CardHeader className="text-center">
        <CardTitle className="text-xl font-serif text-foreground">
          Reserve Your Suite
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Secure your luxury experience at The Vynyard
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="checkin" className="text-sm font-medium">Check-in</Label>
            <div className="relative">
              <Input
                id="checkin"
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="pl-10"
              />
              <Calendar className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
            </div>
          </div>
          <div>
            <Label htmlFor="checkout" className="text-sm font-medium">Check-out</Label>
            <div className="relative">
              <Input
                id="checkout"
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="pl-10"
              />
              <Calendar className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
            </div>
          </div>
        </div>

        <div>
          <Label htmlFor="guests" className="text-sm font-medium">Guests</Label>
          <Select value={guests} onValueChange={setGuests}>
            <SelectTrigger className="pl-10">
              <Users className="w-4 h-4 absolute left-3 text-muted-foreground" />
              <SelectValue placeholder="Select guests" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 Guest</SelectItem>
              <SelectItem value="2">2 Guests</SelectItem>
              <SelectItem value="3">3 Guests</SelectItem>
              <SelectItem value="4">4 Guests</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="suite" className="text-sm font-medium">Suite Type</Label>
          <Select value={suiteType} onValueChange={setSuiteType}>
            <SelectTrigger className="pl-10">
              <MapPin className="w-4 h-4 absolute left-3 text-muted-foreground" />
              <SelectValue placeholder="Select suite type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="superior">Superior Suite</SelectItem>
              <SelectItem value="executive">Executive Suite</SelectItem>
              <SelectItem value="king">King Suite</SelectItem>
              <SelectItem value="penthouse">Penthouse Suite</SelectItem>
            </SelectContent>
          </Select>
        </div>


        <p className="text-xs text-muted-foreground text-center">
          Best rate guaranteed • Free cancellation up to 48h
        </p>
      </CardContent>
    </Card>
  );
};

export default BookingWidget;