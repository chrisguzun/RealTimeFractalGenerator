uniform float zoom;
uniform float time;
uniform vec2 fractalView;
uniform vec2 resolution;
uniform vec2 startingZ;

varying vec2 vertexUV;

#define PI 3.14159265359
#define E 2.71828182846

vec3 gradient(float p){

    float tau = 2.0 * PI;

    p = mod(p + 0.0, 1.0) * tau;

    return vec3(
        (sin(p) + 1.0) / 2.0,
        (sin(p - tau / 3.0) + 1.0) / 2.0,
        (sin(p - 2.0 * tau / 3.0) + 1.0) / 2.0
    ) * 0.5 * vec3(p * 2.0);
}

void main(){

    vec2 uv = vertexUV - vec2(0.5, 0.5);
    uv.x *= resolution.x / resolution.y; // correct for aspect ratio

    vec2 c = uv / zoom + fractalView;
    
    //vec2 z = vec2(0.0, 0.0);
    vec2 z = startingZ;

    if(false){ //swap to render Julia Sets
        vec2 temp = c;
        c = z;
        z = temp;
    }

    int iterationCounter = 0;

    int iterationLimit = 500;

    vec3 color;

    for(int i = 0; i < iterationLimit; i++){

        z = vec2(z.x * z.x - z.y * z.y, z.x * z.y * 2.0) + c; // mandlebrot fractal 
        //z = vec2(abs(z.x) * abs(z.x) - abs(z.y) * abs(z.y), -1.0 * (abs(z.x) * abs(z.y) * 2.0)) + c; // burning ship fractal
        //z = vec2(z.x * z.x - z.y * z.y, z.x * z.y * 2.0) + max(z, c); // has cool spiral things

        iterationCounter++;

        if(z.x * z.x + z.y * z.y > 4.0){
            break;
        }
    }

    float p = float(iterationCounter) / float(iterationLimit);

    if(iterationCounter < iterationLimit){
        color = gradient(p);
    }else{
        color = vec3(0.0,0.0,0.0);
    }

    if(pow(startingZ.x - c.x, 2.0) + pow(startingZ.y - c.y, 2.0) < 0.0001 / pow(zoom, 2.0)){
        //color = 1.0 - color;
    }

    gl_FragColor = vec4(color,1);
}