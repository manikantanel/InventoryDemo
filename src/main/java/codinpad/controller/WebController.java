package codinpad.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class WebController {

    @RequestMapping(value = {
            "/",             // root
            "/inventory",    // optional route
            "/{path:[^\\.]*}" // anything that's not a static file
    })
    public String index() {
        return "forward:/index.html"; // serve React index.html
    }
}
