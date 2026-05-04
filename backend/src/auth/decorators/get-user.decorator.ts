import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { User } from "../../users/entity/user.entity";

export const CurrentUser = createParamDecorator(
    (data: keyof User | undefined, ctx: ExecutionContext): any => {
        const request = ctx.switchToHttp().getRequest();
        const user = request.user;
        return data ? user?.[data] : user;
    },
);
