"use client";
import * as React from 'react';
import { useId } from 'react';
import Timeline from '@mui/lab/Timeline';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';

import TimelineItem, { timelineItemClasses } from '@mui/lab/TimelineItem';
import TimelineOppositeContent, {
    timelineOppositeContentClasses,
} from '@mui/lab/TimelineOppositeContent';
import TimelineDot from '@mui/lab/TimelineDot';
import Typography from '@mui/material/Typography';


import Box from '@mui/material/Box';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';


import AppleIcon from '@mui/icons-material/Apple';
import LaptopMacIcon from '@mui/icons-material/LaptopMac';
import CodeIcon from '@mui/icons-material/Code';
import WorkIcon from '@mui/icons-material/Work';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import GolfCourseIcon from '@mui/icons-material/GolfCourse';

import career from "@/app/career.json";
import { DateShort } from "@/components/date";
import { CopyLink } from "@/components/copyLink";
import { jobId } from "@/lib/format";

import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';


export function CareerTimeline() {
    const jobs = career.jobs;
    const theme = useTheme();
    const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

    const smallScreenAlign = {
        [`& .${timelineItemClasses.root}:before`]: {
            flex: 0,
            padding: 0,
        },
    }

    const regularScreenAlign = {
        [`& .${timelineOppositeContentClasses.root}`]: {
            flex: 0.2,
        },
    }

    const align = isSmallScreen ? smallScreenAlign : regularScreenAlign;

    // A link like /career#apple-2024 opens at that role. The timeline
    // switches between its phone and desktop layouts after it loads, so
    // scroll again once that has settled.
    React.useEffect(() => {
        const id = decodeURIComponent(window.location.hash.slice(1));
        if (!id) return;
        const frame = requestAnimationFrame(() =>
            document.getElementById(id)?.scrollIntoView({ block: "start" })
        );
        return () => cancelAnimationFrame(frame);
    }, [isSmallScreen]);


    return (
        <Timeline
            sx={{ ...align }}
        >
            {jobs.map((job, index) => (
                isSmallScreen ? <JobMobileDevice key={index} job={job} /> : <JobRegular key={index} job={job} />
            ))}
        </Timeline>
    );
}

const ICONS = {
    'laptop': LaptopMacIcon,
    'apple': AppleIcon,
    "SWE": CodeIcon,
    'finance': AccountBalanceIcon,
    'golf': GolfCourseIcon,
    'default': WorkIcon
};


function JobMobileDevice({ job }) {
    const Icon = ICONS[job.icon];
    const boxStyles = { width: '100%' }

    return (
        <TimelineItem className="reveal" id={jobId(job)}>
            <TimelineSeparator>
                <TimelineConnector sx={{ bgcolor: 'divider' }} />
                <TimelineDot sx={{ background: 'linear-gradient(135deg, #b388ff, #8a2be2)', boxShadow: '0 0 0 4px rgba(138,43,226,0.18), 0 0 18px rgba(138,43,226,0.55)' }}>
                    {Icon && <Icon />}
                </TimelineDot>
                <TimelineConnector sx={{ bgcolor: 'divider' }} />
            </TimelineSeparator>
            <TimelineContent>
                <Typography variant="body2" color="text.secondary">
                    <DateShort dateString={job.startDate} />
                </Typography>
                <Box sx={{ paddingBottom: 2 }}>
                    <Typography variant="subtitle1" component="h2">
                        {job.title}
                        <CopyLink href={`#${jobId(job)}`} label={`${job.title} at ${job.company}`} sx={{ ml: 0.5 }} />
                    </Typography>
                    <Typography variant='body2'>{job.company}</Typography>
                    <Typography variant='caption'>{job.location}</Typography>
                </Box>
                <Box>
                    <JobDetails
                        title={"Responsibilities"}
                        listItem={job.responsibilities}
                        boxStyles={boxStyles}
                    />
                    <ThoughtSection
                        title="Thoughts"
                        content={job.thoughts}
                        boxStyles={boxStyles}
                    />
                    <AccordionSection
                        title={"Skills"}
                        listItem={job.skills}
                        boxStyles={boxStyles}
                    />
                </Box>
            </TimelineContent>
        </TimelineItem >
    );
}

function JobRegular({ job }) {
    const Icon = ICONS[job.icon];
    const boxStyles = { width: '100%', maxWidth: 720 }

    return (
        <TimelineItem className="reveal" id={jobId(job)}>
            <TimelineOppositeContent
                align="right"
                variant="body2"
                color="text.secondary"
            >
                <DateShort dateString={job.startDate} />
            </TimelineOppositeContent>
            <TimelineSeparator>

                <TimelineConnector sx={{ bgcolor: 'divider' }} />
                <TimelineDot sx={{ background: 'linear-gradient(135deg, #b388ff, #8a2be2)', boxShadow: '0 0 0 4px rgba(138,43,226,0.18), 0 0 18px rgba(138,43,226,0.55)' }}>
                    {Icon && <Icon />}
                </TimelineDot>
                <TimelineConnector sx={{ bgcolor: 'divider' }} />


            </TimelineSeparator>
            <TimelineContent>

                <Box sx={{ paddingBottom: 1, mb: 5 }}>
                    <Box>
                        <Typography variant="h6" component="h2">
                            {job.title}
                            <CopyLink href={`#${jobId(job)}`} label={`${job.title} at ${job.company}`} sx={{ ml: 0.5 }} />
                        </Typography>
                        <Typography variant='body2'>{job.company}</Typography>
                        <Typography variant='caption'>{job.location}</Typography>


                    </Box>
                    <Box>   
                        <JobDetails
                            title={"Responsibilities"}
                            listItem={job.responsibilities}
                            boxStyles={boxStyles}
                        />
                        <ThoughtSection
                            title="Thoughts"
                            content={job.thoughts}
                            boxStyles={boxStyles}
                        />
                        <AccordionSection
                            title={"Skills"}
                            listItem={job.skills}
                            boxStyles={boxStyles}
                        />
                    </Box>
                </Box>

            </TimelineContent>
        </TimelineItem>
    );
}



function ListAccordion({ title, items, boxStyles }) {
    const id = useId();
    const visible = (items || []).filter((item) => item && item.trim());
    if (visible.length === 0) return null;
    return (
        <Accordion disableGutters sx={{ ...boxStyles, bgcolor: 'rgba(14, 14, 18, 0.72)', border: 1, borderColor: 'rgba(255,255,255,0.08)', borderRadius: 2, overflow: 'hidden', '&:before': { display: 'none' }, mb: 1 }}>
            <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls={`${id}-content`}
                id={`${id}-header`}
            >
                <Typography>{title}</Typography>
            </AccordionSummary>
            <AccordionDetails id={`${id}-content`} role="region" aria-labelledby={`${id}-header`}>
                <ul style={{ margin: 0, paddingLeft: '1.25em' }}>
                    {visible.map((item, index) => (
                        <li key={index}>
                            <Typography align="left" sx={{ paddingBottom: 1 }}>{item}</Typography>
                        </li>
                    ))}
                </ul>
            </AccordionDetails>
        </Accordion>
    );
}

function ThoughtSection({ title, content, boxStyles }) {
    return <ListAccordion title={title} items={content} boxStyles={boxStyles} />;
}

function JobDetails({ title, listItem, boxStyles }) {
    return <ListAccordion title={title} items={listItem} boxStyles={boxStyles} />;
}

function AccordionSection({ title, listItem, boxStyles }) {
    return <ListAccordion title={title} items={listItem} boxStyles={boxStyles} />;
}
