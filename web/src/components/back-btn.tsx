import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";

import { Button } from "@/components/ui/button";

export default function BackBtn({ title = "Go Back" }: { title?: string }) {
  const navigate = useNavigate();

  return (
    <Button
      size="sm"
      variant="outline"
      onClick={() => navigate(-1)}
      className="mb-3 cursor-pointer"
    >
      <ArrowLeft />
      <span>{title}</span>
    </Button>
  );
}
