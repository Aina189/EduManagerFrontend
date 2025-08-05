import { Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogTrigger,
} from "../ui/alert-dialog";
import { on } from "node:events";

interface AlertDialogComponentProps {
  onAccept: () => void;
  title: string;
  description?: string;
  valueAccept?: string;
  children?: React.ReactNode;
}

export default function AlertDialogComponent({
    children,
  onAccept,
  valueAccept,
  title,
  description,
}: AlertDialogComponentProps) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline" size="sm">
          {children || <Trash2 className="h-4 w-4" />}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">{title}</h3>
          <p>{description || "Êtes-vous sûr ?"}</p>
          <AlertDialogFooter>
            <Button
              variant="secondary"
              onClick={() => {
                onAccept();
              }}
            >
              {valueAccept || "Supprimer"}
            </Button>

            <AlertDialogCancel>Annuler</AlertDialogCancel>
          </AlertDialogFooter>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
