# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,572、ページの関数の一番上の関数 1,815、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24929 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33122 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32140 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26349 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5890 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34045 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24673 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27804 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29943 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14999 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36911 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18381 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27019 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23758 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9877 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21064 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35195 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22751 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21836 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18604 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12401 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23550 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31733 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28233 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19168 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34890 | 146 | tools | 0480-tools-1.js |
| revShells | 17860 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18124 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5186 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15703 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12571 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1930 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2925 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1751 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11619 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1937 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2430 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28414 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8985 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2892 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28527 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32012 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1934 | 60 | 2 | keepLine, releaseKept |
| histSel | 1911 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1939 | 8 | 2 | liveCell, liveCellOff |
| page | 2221 | 8 | 2 | setPage, settingsChanged |
| sugData | 13739 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1913 | 5 | 2 | memAdd, memOp |
| backupTip | 39111 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1911 | 4 | 2 | closeNews, showNews |
| fromBand | 1940 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5812 | 4 | 2 | commit, commitWork |
| stopping | 5812 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39176 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1911 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1939 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2010 | 2 | 2 | autoFold, foldKeys |
| refitT | 902 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 988 | 1 | 2 | openSettings, saveSettings |
| livePending | 1938 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3696 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5812 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13060 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13739 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37805 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38419 | 1 | 2 | fileSaved, saveText |
| S | 951 | 81 | 1 | openSettings |
| NF | 1020 | 46 | 1 | applyNumFmt |
| commaMode | 1020 | 30 | 1 | applyNumFmt |
| engineReady | 3696 | 13 | 1 | tryEngine |
| ansNos | 1769 | 10 | 1 | setAnsNos |
| PRO | 1309 | 6 | 1 | proChanged |
| dualKeys | 2430 | 6 | 1 | applyDualKeys |
| keysFolded | 2474 | 6 | 1 | foldKeys |
| rpnKeys | 2385 | 5 | 1 | buildKeypad |
| histTouching | 1953 | 4 | 1 | histTouchEnd |
| digitsSeen | 29359 | 4 | 1 | digitsMark |
| histReveal | 1943 | 3 | 1 | revealHistLine |
| pinch | 2070 | 3 | 1 | bindPinch |
| engineName | 37317 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1938 | 2 | 1 | showPreview |
| progEl | 2602 | 2 | 1 | progBand |
| rpnEl | 2802 | 2 | 1 | rpnPaint |
| previewTimer | 3696 | 2 | 1 | exprChanged |
| busyTimer | 5812 | 2 | 1 | commitWork |
| flashTimer | 6183 | 2 | 1 | flashRecorded |
| iRad | 16114 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 598 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 880 | 1 | — | 0040-settings.js |
| clampText | 881 | 1 | — | 0040-settings.js |
| textFactor | 882 | 1 | — | 0040-settings.js |
| textScale | 883 | 1 | — | 0040-settings.js |
| histScale | 884 | 1 | — | 0040-settings.js |
| wrapMode | 892 | 1 | — | 0040-settings.js |
| wrapChars | 893 | 1 | — | 0040-settings.js |
| applyWrap | 894 | 5 | — | 0040-settings.js |
| applyTextSize | 903 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 919 | 5 | refitT | 0040-settings.js |
| setTextFactor | 926 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1002 | 4 | — | 0050-number-format.js |
| localeFormat | 1009 | 11 | — | 0050-number-format.js |
| groupLike | 1027 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1042 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1082 | 14 | — | 0050-number-format.js |
| isDigit | 1096 | 1 | — | 0050-number-format.js |
| dotInComma | 1098 | 1 | — | 0050-number-format.js |
| ungroupDots | 1104 | 5 | — | 0050-number-format.js |
| unApart | 1112 | 1 | — | 0050-number-format.js |
| toInternal | 1113 | 12 | — | 0050-number-format.js |
| basedPoint | 1126 | 1 | — | 0050-number-format.js |
| toDisplay | 1131 | 1 | — | 0050-number-format.js |
| answerDisplay | 1133 | 1 | — | 0050-number-format.js |
| withSigns | 1134 | 7 | — | 0050-number-format.js |
| displayed | 1141 | 8 | — | 0050-number-format.js |
| mathSource | 1166 | 13 | — | 0050-number-format.js |
| commaMath | 1180 | 17 | — | 0050-number-format.js |
| decSign | 1198 | 1 | — | 0050-number-format.js |
| digitSpaces | 1210 | 27 | — | 0050-number-format.js |
| groupedRun | 1240 | 11 | — | 0050-number-format.js |
| barsProblem | 1254 | 5 | — | 0050-number-format.js |
| formatProblem | 1260 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1310 | 8 | — | 0060-pro.js |
| proOffered | 1318 | 1 | — | 0060-pro.js |
| hasPro | 1319 | 1 | — | 0060-pro.js |
| proGate | 1390 | 6 | — | 0060-pro.js |
| maxPrecision | 1396 | 1 | — | 0060-pro.js |
| try3dLeft | 1406 | 4 | — | 0060-pro.js |
| can3d | 1410 | 1 | — | 0060-pro.js |
| may3d | 1412 | 1 | — | 0060-pro.js |
| open3dOk | 1414 | 6 | — | 0060-pro.js |
| startTry3d | 1420 | 6 | — | 0060-pro.js |
| endTry3d | 1427 | 7 | — | 0060-pro.js |
| showTry3d | 1434 | 1 | — | 0060-pro.js |
| trycadLeft | 1439 | 1 | — | 0060-pro.js |
| trycadMark | 1443 | 1 | — | 0060-pro.js |
| trycadWasOn | 1444 | 1 | — | 0060-pro.js |
| cadOk | 1445 | 12 | — | 0060-pro.js |
| endTrycad | 1457 | 6 | — | 0060-pro.js |
| left3d | 1465 | 6 | — | 0060-pro.js |
| reviewApi | 1495 | 4 | — | 0060-pro.js |
| reviewRec | 1499 | 1 | — | 0060-pro.js |
| installTime | 1507 | 6 | — | 0060-pro.js |
| reviewWhy | 1514 | 22 | — | 0060-pro.js |
| reviewMoment | 1537 | 6 | — | 0060-pro.js |
| askReview | 1543 | 6 | — | 0060-pro.js |
| reviewNote | 1549 | 1 | — | 0060-pro.js |
| noteUse | 1555 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1560 | 9 | — | 0060-pro.js |
| reviewDone | 1570 | 7 | — | 0060-pro.js |
| decimalsOnly | 1584 | 1 | — | 0060-pro.js |
| withFraction | 1586 | 1 | — | 0060-pro.js |
| optsFor | 1587 | 4 | — | 0060-pro.js |
| addNotes | 1594 | 4 | — | 0060-pro.js |
| exactBeside | 1601 | 4 | — | 0060-pro.js |
| plainerForms | 1605 | 19 | — | 0060-pro.js |
| engineOpts | 1624 | 7 | — | 0060-pro.js |
| timeLimit | 1656 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1674 | 14 | — | 0070-history.js |
| histLineCheck | 1716 | 16 | — | 0070-history.js |
| validAnsNo | 1732 | 1 | — | 0070-history.js |
| histNoOf | 1750 | 1 | — | 0070-history.js |
| numberLines | 1753 | 6 | histNo | 0070-history.js |
| ansSkip | 1768 | 1 | — | 0070-history.js |
| setAnsNos | 1777 | 4 | ansNos | 0070-history.js |
| ansOf | 1783 | 13 | — | 0070-history.js |
| ansFollowHistory | 1798 | 9 | — | 0070-history.js |
| ansOfNow | 1808 | 7 | — | 0070-history.js |
| keepAsAns | 1817 | 15 | — | 0070-history.js |
| ansAgain | 1832 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1855 | 6 | — | 0070-history.js |
| ansNowAt | 1862 | 6 | — | 0070-history.js |
| toAsk | 1883 | 1 | — | 0070-history.js |
| askUses | 1884 | 16 | — | 0070-history.js |
| saveHistoryNow | 1901 | 1 | — | 0070-history.js |
| trimHistory | 1904 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1964 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1970 | 1 | — | 0080-elements-1.js |
| histUser | 1971 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1972 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1998 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2013 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2024 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2046 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2052 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2071 | 1 | — | 0080-elements-1.js |
| pinchApply | 2074 | 9 | — | 0080-elements-1.js |
| freezeLong | 2087 | 9 | — | 0080-elements-1.js |
| thawLong | 2096 | 1 | — | 0080-elements-1.js |
| bindPinch | 2097 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2207 | 1 | — | 0080-elements-1.js |
| makeKey | 2246 | 46 | — | 0080-elements-1.js |
| bindPress | 2295 | 25 | — | 0080-elements-1.js |
| openVarPop | 2323 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2335 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2341 | 1 | — | 0080-elements-1.js |
| symPage | 2345 | 23 | — | 0080-elements-1.js |
| symFields | 2369 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2386 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2432 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2455 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2456 | 12 | — | 0080-elements-1.js |
| foldKeys | 2475 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2491 | 35 | — | 0080-elements-1.js |
| setPage | 2526 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2539 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2552 | 9 | — | 0080-elements-1.js |
| progOn | 2572 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2573 | 4 | — | 0080-elements-1.js |
| progType | 2578 | 7 | — | 0080-elements-1.js |
| progInt | 2586 | 5 | — | 0080-elements-1.js |
| progParts | 2591 | 11 | — | 0080-elements-1.js |
| progBand | 2603 | 10 | progEl | 0080-elements-1.js |
| progSave | 2613 | 1 | — | 0080-elements-1.js |
| rpnClean | 2629 | 10 | — | 0080-elements-1.js |
| rpnItem | 2640 | 8 | — | 0080-elements-1.js |
| rpnLine | 2649 | 1 | — | 0080-elements-1.js |
| rpnFill | 2651 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2658 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2665 | 1 | — | 0080-elements-1.js |
| rpnSave | 2667 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2668 | 1 | — | 0080-elements-1.js |
| rpnKey | 2672 | 7 | — | 0080-elements-1.js |
| rpnArg | 2682 | 14 | — | 0080-elements-1.js |
| rpnWork | 2699 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2709 | 1 | — | 0080-elements-1.js |
| rpnTake | 2710 | 16 | — | 0080-elements-1.js |
| rpnOp | 2726 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2751 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2762 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2773 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2779 | 7 | — | 0080-elements-1.js |
| rpnShown | 2790 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2803 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2832 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2835 | 6 | — | 0080-elements-1.js |
| progRefresh | 2842 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2847 | 37 | — | 0080-elements-1.js |
| offerUndo | 2893 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2898 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2916 | 6 | — | 0080-elements-1.js |
| nfOpts | 2926 | 1 | — | 0080-elements-1.js |
| tgt | 2930 | 1 | — | 0080-elements-1.js |
| boxed | 2930 | 1 | — | 0080-elements-1.js |
| targetChanged | 2933 | 1 | — | 0080-elements-1.js |
| boxSelected | 2935 | 1 | — | 0080-elements-1.js |
| stepOver | 2937 | 1 | — | 0080-elements-1.js |
| insert | 2938 | 34 | — | 0080-elements-1.js |
| naturalKey | 2977 | 17 | — | 0080-elements-1.js |
| naturalMove | 2996 | 11 | — | 0080-elements-1.js |
| mlOn | 3015 | 1 | — | 0080-elements-1.js |
| mlSetup | 3026 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3057 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3059 | 1 | — | 0080-elements-1.js |
| mlFromField | 3063 | 22 | — | 0080-elements-1.js |
| mlPlain | 3085 | 5 | — | 0080-elements-1.js |
| mlChanged | 3092 | 9 | — | 0080-elements-1.js |
| mlText | 3101 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3102 | 2 | — | 0080-elements-1.js |
| mlWords | 3105 | 5 | — | 0080-elements-1.js |
| mlInsert | 3111 | 14 | — | 0080-elements-1.js |
| mlAction | 3126 | 8 | — | 0080-elements-1.js |
| action | 3134 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3224 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3343 | 14 | — | 0080-elements-1.js |
| autosize | 3357 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3379 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3386 | 15 | — | 0080-elements-1.js |
| revealX | 3401 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3424 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3459 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3460 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3496 | 1 | — | 0086-key-modes.js |
| kmParen | 3498 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3504 | 5 | — | 0086-key-modes.js |
| kmBuild | 3509 | 12 | — | 0086-key-modes.js |
| firstModes | 3522 | 5 | — | 0086-key-modes.js |
| kmTitle | 3535 | 1 | — | 0086-key-modes.js |
| kmChoose | 3536 | 5 | — | 0086-key-modes.js |
| kmSet | 3541 | 4 | — | 0086-key-modes.js |
| kmSync | 3546 | 23 | — | 0086-key-modes.js |
| kmLeave | 3570 | 1 | — | 0086-key-modes.js |
| focusExpr | 3571 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3585 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3604 | 9 | — | 0090-elements-2.js |
| givenExpr | 3620 | 44 | — | 0090-elements-2.js |
| stopped | 3665 | 1 | — | 0090-elements-2.js |
| partOnly | 3667 | 14 | — | 0090-elements-2.js |
| leftOver | 3682 | 4 | — | 0090-elements-2.js |
| normalizeField | 3686 | 7 | — | 0090-elements-2.js |
| noteField | 3703 | 9 | — | 0090-elements-2.js |
| stepField | 3712 | 13 | — | 0090-elements-2.js |
| syncTyping | 3748 | 1 | — | 0090-elements-2.js |
| exprChanged | 3749 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3770 | 1 | — | 0090-elements-2.js |
| asRead | 3771 | 1 | — | 0090-elements-2.js |
| treeProblem | 3779 | 28 | — | 0090-elements-2.js |
| isOpen | 3808 | 1 | — | 0090-elements-2.js |
| updateMathView | 3812 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3845 | 9 | — | 0090-elements-2.js |
| mathMarks | 3857 | 9 | — | 0090-elements-2.js |
| naturalSource | 3872 | 8 | — | 0090-elements-2.js |
| revealAt | 3880 | 10 | — | 0090-elements-2.js |
| revealIn | 3891 | 5 | — | 0090-elements-2.js |
| inputNotes | 3942 | 72 | — | 0090-elements-2.js |
| withNotes | 4016 | 10 | — | 0090-elements-2.js |
| previewFor | 4028 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4053 | 9 | — | 0090-elements-2.js |
| previewRefs | 4065 | 9 | — | 0090-elements-2.js |
| stopPreview | 4076 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4077 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4116 | 17 | — | 0090-elements-2.js |
| resultOf | 4135 | 1 | — | 0090-elements-2.js |
| shownText | 4136 | 6 | — | 0090-elements-2.js |
| displayResult | 4142 | 7 | — | 0090-elements-2.js |
| typedAgain | 4153 | 5 | — | 0090-elements-2.js |
| copyResultText | 4158 | 5 | — | 0090-elements-2.js |
| latexOf | 4166 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4200 | 20 | — | 0090-elements-2.js |
| ungroupText | 4222 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4228 | 4 | — | 0090-elements-2.js |
| resultText | 4232 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4243 | 40 | — | 0090-elements-2.js |
| supText | 4296 | 1 | — | 0090-elements-2.js |
| topApprox | 4298 | 13 | — | 0090-elements-2.js |
| answerWords | 4314 | 6 | — | 0090-elements-2.js |
| resultLines | 4321 | 7 | — | 0090-elements-2.js |
| hasUnits | 4329 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4337 | 7 | — | 0090-elements-2.js |
| numberNodes | 4347 | 41 | — | 0090-elements-2.js |
| plainInto | 4389 | 14 | — | 0090-elements-2.js |
| groupText | 4409 | 14 | — | 0090-elements-2.js |
| mathWords | 4427 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4491 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4522 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4559 | 7 | — | 0090-elements-2.js |
| showResult | 4566 | 20 | — | 0090-elements-2.js |
| showReply | 4586 | 1 | — | 0090-elements-2.js |
| fitLines | 4589 | 34 | — | 0090-elements-2.js |
| isMathWord | 4626 | 1 | — | 0090-elements-2.js |
| mathResult | 4629 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4843 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4844 | 6 | — | 0090-elements-2.js |
| argName | 4930 | 8 | — | 0090-elements-2.js |
| argNames | 4938 | 1 | — | 0090-elements-2.js |
| kindText | 4939 | 7 | — | 0090-elements-2.js |
| localMessage | 4948 | 16 | — | 0090-elements-2.js |
| sayable | 4972 | 1 | — | 0090-elements-2.js |
| POLE | 4973 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4974 | 1 | — | 0090-elements-2.js |
| typedCall | 4976 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4980 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4991 | 1 | — | 0100-giac-1.js |
| casKind | 4995 | 4 | — | 0100-giac-1.js |
| lateReply | 4999 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5001 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5014 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5015 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5025 | 7 | — | 0100-giac-1.js |
| casHint | 5033 | 13 | — | 0100-giac-1.js |
| casLoad | 5049 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5053 | 9 | — | 0100-giac-1.js |
| casFailText | 5064 | 1 | — | 0100-giac-1.js |
| casPlain | 5071 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5072 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5077 | 6 | — | 0100-giac-1.js |
| casChecks | 5086 | 1 | — | 0100-giac-1.js |
| casSame | 5087 | 1 | — | 0100-giac-1.js |
| casClose | 5087 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5088 | 1 | — | 0100-giac-1.js |
| casCheck | 5088 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5095 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5125 | 21 | — | 0100-giac-1.js |
| casAngled | 5151 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5157 | 16 | — | 0100-giac-1.js |
| casSigned | 5176 | 9 | — | 0100-giac-1.js |
| casTry | 5186 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5334 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5357 | 65 | — | 0100-giac-1.js |
| whyNone | 5423 | 6 | — | 0100-giac-1.js |
| topArgs | 5430 | 10 | — | 0100-giac-1.js |
| orderNote | 5442 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5445 | 1 | — | 0100-giac-1.js |
| engineForm | 5446 | 1 | — | 0100-giac-1.js |
| exactAgain | 5457 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5468 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5506 | 15 | — | 0100-giac-1.js |
| quantityName | 5521 | 1 | — | 0100-giac-1.js |
| dimText | 5523 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5535 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5545 | 11 | — | 0100-giac-1.js |
| targetOf | 5557 | 19 | — | 0100-giac-1.js |
| dimSum | 5577 | 1 | — | 0100-giac-1.js |
| powersOf | 5578 | 1 | — | 0100-giac-1.js |
| sourceOf | 5580 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5599 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5600 | 1 | — | 0100-giac-1.js |
| otherKind | 5601 | 1 | — | 0100-giac-1.js |
| nearKind | 5604 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5662 | 25 | — | 0100-giac-1.js |
| showPreview | 5695 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5707 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5708 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5709 | 39 | — | 0100-giac-1.js |
| inchHint | 5751 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5765 | 1 | — | 0100-giac-1.js |
| symbolNote | 5768 | 21 | — | 0100-giac-1.js |
| inNote | 5790 | 4 | — | 0100-giac-1.js |
| inchNote | 5794 | 10 | — | 0100-giac-1.js |
| cutMessage | 5805 | 6 | — | 0100-giac-1.js |
| STARTING | 5812 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5827 | 1 | — | 0100-giac-1.js |
| fieldStep | 5828 | 1 | — | 0100-giac-1.js |
| later | 5829 | 1 | — | 0100-giac-1.js |
| waits | 5830 | 1 | — | 0100-giac-1.js |
| commit | 5851 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5870 | 5 | — | 0100-giac-1.js |
| unanswered | 5877 | 7 | — | 0100-giac-1.js |
| exactCame | 5887 | 3 | — | 0100-giac-1.js |
| commitWork | 5890 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6175 | 1 | — | 0100-giac-1.js |
| keptStale | 6176 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6180 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6184 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6195 | 11 | — | 0100-giac-1.js |
| keepLine | 6206 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6247 | 20 | — | 0100-giac-1.js |
| releaseKept | 6269 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6301 | 1 | — | 0100-giac-1.js |
| keptCut | 6308 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6359 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6384 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6417 | 16 | — | 0100-giac-1.js |
| definitionKept | 6435 | 23 | — | 0100-giac-1.js |
| definitionMade | 6458 | 11 | — | 0100-giac-1.js |
| setInput | 6469 | 12 | — | 0100-giac-1.js |
| hasAns | 6487 | 1 | — | 0110-giac-2.js |
| ansResolved | 6488 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6509 | 7 | — | 0110-giac-2.js |
| announce | 6541 | 7 | — | 0110-giac-2.js |
| formBoxes | 6574 | 1 | — | 0110-giac-2.js |
| cfRow | 6576 | 1 | — | 0110-giac-2.js |
| cfCol | 6577 | 1 | — | 0110-giac-2.js |
| cfOp | 6578 | 1 | — | 0110-giac-2.js |
| cfBig | 6579 | 1 | — | 0110-giac-2.js |
| cfT | 6580 | 1 | — | 0110-giac-2.js |
| cfLbl | 6581 | 1 | — | 0110-giac-2.js |
| textWidth | 6681 | 1 | — | 0110-giac-2.js |
| cfTeX | 6683 | 1 | — | 0110-giac-2.js |
| renderTeX | 6684 | 4 | — | 0110-giac-2.js |
| scanBox | 6692 | 11 | — | 0110-giac-2.js |
| boxText | 6704 | 5 | — | 0110-giac-2.js |
| asUnknown | 6712 | 5 | — | 0110-giac-2.js |
| formUnknown | 6720 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6722 | 9 | — | 0110-giac-2.js |
| formVar | 6732 | 5 | — | 0110-giac-2.js |
| formValue | 6737 | 10 | — | 0110-giac-2.js |
| eqNames | 6748 | 4 | — | 0110-giac-2.js |
| countEq | 6752 | 1 | — | 0110-giac-2.js |
| formProblems | 6754 | 36 | — | 0110-giac-2.js |
| formMissing | 6791 | 9 | — | 0110-giac-2.js |
| openForm | 6801 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6924 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6986 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7010 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7060 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7064 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7099 | 7 | — | 0110-giac-2.js |
| showCellPos | 7106 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7111 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7140 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7150 | 1 | — | 0110-giac-2.js |
| buildEquations | 7151 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7185 | 2 | — | 0110-giac-2.js |
| removeEquation | 7187 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7198 | 6 | — | 0110-giac-2.js |
| eqSide | 7205 | 5 | — | 0110-giac-2.js |
| solveExpr | 7210 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7224 | 4 | — | 0110-giac-2.js |
| closeForm | 7228 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7240 | 4 | — | 0110-giac-2.js |
| focusBox | 7247 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7256 | 11 | — | 0110-giac-2.js |
| formEnter | 7270 | 17 | — | 0110-giac-2.js |
| formChanged | 7287 | 68 | — | 0110-giac-2.js |
| revealResult | 7359 | 14 | — | 0110-giac-2.js |
| formInsert | 7374 | 17 | — | 0110-giac-2.js |
| formCalculate | 7391 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7424 | 8 | — | 0110-giac-2.js |
| formRestore | 7432 | 8 | — | 0110-giac-2.js |
| formRemember | 7441 | 19 | — | 0110-giac-2.js |
| keepDraft | 7463 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7468 | 5 | — | 0110-giac-2.js |
| formStep | 7474 | 14 | — | 0110-giac-2.js |
| formClear | 7488 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7499 | 23 | — | 0110-giac-2.js |
| matrixCells | 7523 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7533 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7546 | 8 | — | 0110-giac-2.js |
| tableIn | 7563 | 18 | — | 0110-giac-2.js |
| splitRow | 7581 | 1 | — | 0110-giac-2.js |
| pasteValue | 7597 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7605 | 10 | — | 0110-giac-2.js |
| pastedValues | 7616 | 7 | — | 0110-giac-2.js |
| pastedCells | 7624 | 8 | — | 0110-giac-2.js |
| pasteText | 7634 | 6 | — | 0110-giac-2.js |
| clipApi | 7643 | 1 | — | 0110-giac-2.js |
| clipShow | 7646 | 4 | — | 0110-giac-2.js |
| clipLook | 7650 | 8 | — | 0110-giac-2.js |
| clipPaste | 7658 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7671 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7740 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7749 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7778 | 27 | — | 0110-giac-2.js |
| parseBlock | 7806 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7820 | 21 | — | 0110-giac-2.js |
| formPaste | 7841 | 28 | — | 0110-giac-2.js |
| splitTop | 7871 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7882 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7925 | 9 | — | 0110-giac-2.js |
| hasX | 7940 | 1 | — | 0110-giac-2.js |
| r6 | 7941 | 1 | — | 0110-giac-2.js |
| eqVars | 7942 | 4 | — | 0110-giac-2.js |
| formGraphable | 7946 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7966 | 12 | — | 0110-giac-2.js |
| around | 7978 | 1 | — | 0110-giac-2.js |
| pairText | 7980 | 1 | — | 0110-giac-2.js |
| formGraph | 7981 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8065 | 11 | — | 0120-giac-3.js |
| plotSystem | 8077 | 15 | — | 0120-giac-3.js |
| matrixRows | 8103 | 15 | — | 0120-giac-3.js |
| graphRoute | 8118 | 39 | — | 0120-giac-3.js |
| graphOf | 8157 | 23 | — | 0120-giac-3.js |
| graphLabel | 8181 | 2 | — | 0120-giac-3.js |
| plottable | 8188 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8197 | 1 | — | 0120-giac-3.js |
| beforeClose | 8199 | 4 | — | 0120-giac-3.js |
| selectBox | 8205 | 17 | — | 0120-giac-3.js |
| firstPart | 8224 | 1 | — | 0120-giac-3.js |
| referenceParts | 8238 | 1 | — | 0120-giac-3.js |
| referenceText | 8239 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8240 | 1 | — | 0120-giac-3.js |
| lineRefs | 8242 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8243 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8270 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8292 | 1 | — | 0120-giac-3.js |
| asValue | 8295 | 1 | — | 0120-giac-3.js |
| refsPut | 8297 | 23 | — | 0120-giac-3.js |
| putAns | 8326 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8337 | 1 | — | 0120-giac-3.js |
| isOwnName | 8348 | 1 | — | 0120-giac-3.js |
| ansApart | 8349 | 1 | — | 0120-giac-3.js |
| ansFixed | 8350 | 12 | — | 0120-giac-3.js |
| ansNot | 8362 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8376 | 1 | — | 0120-giac-3.js |
| hasConstant | 8409 | 4 | — | 0120-giac-3.js |
| rowValue | 8414 | 9 | — | 0120-giac-3.js |
| wrapValue | 8428 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8431 | 7 | — | 0120-giac-3.js |
| roundHowText | 8439 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8445 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8451 | 1 | — | 0120-giac-3.js |
| sureZeros | 8456 | 6 | — | 0120-giac-3.js |
| endsOf | 8463 | 4 | — | 0120-giac-3.js |
| farFrom | 8468 | 8 | — | 0120-giac-3.js |
| halfUlp | 8477 | 1 | — | 0120-giac-3.js |
| keptValue | 8485 | 11 | — | 0120-giac-3.js |
| applyUnc | 8498 | 1 | — | 0120-giac-3.js |
| settlePM | 8503 | 1 | — | 0120-giac-3.js |
| settleUnc | 8508 | 24 | — | 0120-giac-3.js |
| pmRight | 8549 | 1 | — | 0120-giac-3.js |
| lossKind | 8550 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8565 | 1 | — | 0120-giac-3.js |
| lossFound | 8569 | 18 | — | 0120-giac-3.js |
| settleLoss | 8589 | 35 | — | 0120-giac-3.js |
| lossPreview | 8626 | 6 | — | 0120-giac-3.js |
| decParts | 8634 | 1 | — | 0120-giac-3.js |
| sigDigits | 8636 | 1 | — | 0120-giac-3.js |
| roundSig | 8638 | 1 | — | 0120-giac-3.js |
| decAgree | 8640 | 1 | — | 0120-giac-3.js |
| curPrecision | 8642 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8646 | 1 | — | 0120-giac-3.js |
| ansBack | 8662 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8680 | 1 | — | 0120-giac-3.js |
| bigGet | 8686 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8689 | 1 | — | 0120-giac-3.js |
| bigTried | 8690 | 1 | — | 0120-giac-3.js |
| hpGet | 8691 | 1 | — | 0120-giac-3.js |
| selUnc | 8695 | 5 | — | 0120-giac-3.js |
| lineUsable | 8701 | 1 | — | 0120-giac-3.js |
| refApprox | 8703 | 7 | — | 0120-giac-3.js |
| refineRefs | 8714 | 36 | — | 0120-giac-3.js |
| askExact | 8760 | 8 | — | 0120-giac-3.js |
| askValue | 8768 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8784 | 23 | — | 0120-giac-3.js |
| knowSure | 8809 | 26 | — | 0120-giac-3.js |
| sureRefs | 8836 | 6 | — | 0120-giac-3.js |
| lineAgain | 8847 | 1 | — | 0120-giac-3.js |
| ungrouped | 8848 | 1 | — | 0120-giac-3.js |
| bigExact | 8849 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8890 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8902 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8908 | 4 | — | 0120-giac-3.js |
| insertResult | 8913 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8952 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8961 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8963 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8969 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8970 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8978 | 1 | — | 0120-giac-3.js |
| renderHistory | 8986 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9025 | 6 | — | 0120-giac-3.js |
| drawOlder | 9031 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9049 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9053 | 12 | — | 0120-giac-3.js |
| historyItem | 9066 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9129 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9155 | 16 | — | 0120-giac-3.js |
| oneItems | 9178 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9179 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9180 | 11 | — | 0120-giac-3.js |
| oneLines | 9191 | 14 | — | 0120-giac-3.js |
| edgeFade | 9207 | 6 | — | 0120-giac-3.js |
| fadeSel | 9217 | 1 | — | 0120-giac-3.js |
| fadesIn | 9218 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9231 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9244 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9275 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9327 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9328 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9336 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9371 | 1 | — | 0120-giac-3.js |
| historyMenu | 9372 | 93 | — | 0120-giac-3.js |
| functionOfX | 9467 | 8 | — | 0120-giac-3.js |
| outerParens | 9476 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9491 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9550 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9560 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9572 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9587 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9592 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9605 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9607 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9620 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9623 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9644 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9650 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9651 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9658 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9688 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9689 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9693 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9711 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9829 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9877 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10068 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10130 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10165 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10186 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11300 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11314 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11317 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11323 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11324 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11341 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11345 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11346 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11358 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11368 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11430 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11470 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11603 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11645 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11652 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11653 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11665 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11666 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11667 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11668 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11674 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11700 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11714 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11721 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11737 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11806 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11848 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11857 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11866 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11875 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11885 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11901 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11909 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11915 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11931 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11936 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11948 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11949 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11951 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11954 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11960 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11973 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11974 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11976 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11983 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12004 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12015 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12026 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12047 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12057 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12067 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12074 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12082 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12083 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12132 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12136 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12146 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12195 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12213 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12214 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12215 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12216 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12219 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12224 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12231 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12234 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12247 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12249 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12260 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12268 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12296 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12298 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12312 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12328 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12362 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12376 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12383 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12384 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12396 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12401 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12563 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12573 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12591 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12600 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12621 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12627 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12648 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12654 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12664 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12679 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12711 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12716 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12755 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12785 | 4 | — | 0150-a-line-of-the.js |
| layers | 12789 | 17 | — | 0150-a-line-of-the.js |
| panel | 12808 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12853 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12928 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12936 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12953 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13004 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13034 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13061 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13066 | 14 | — | 0160-examples.js |
| runStarter | 13080 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13090 | 1 | — | 0160-examples.js |
| useExample | 13232 | 4 | — | 0160-examples.js |
| openExamples | 13236 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13272 | 8 | — | 0170-catalogs.js |
| readCatalog | 13287 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13353 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13361 | 7 | — | 0170-catalogs.js |
| catName | 13409 | 1 | — | 0170-catalogs.js |
| openCatalog | 13579 | 67 | — | 0170-catalogs.js |
| localName | 13651 | 8 | — | 0170-catalogs.js |
| catalogRow | 13659 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13699 | 6 | — | 0170-catalogs.js |
| argSep | 13707 | 1 | — | 0170-catalogs.js |
| syntaxText | 13708 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13719 | 4 | — | 0170-catalogs.js |
| useItem | 13723 | 5 | — | 0170-catalogs.js |
| unitText | 13766 | 5 | — | 0170-catalogs.js |
| loadSugData | 13771 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13778 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13806 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13822 | 15 | — | 0170-catalogs.js |
| unitsIn | 13839 | 14 | — | 0170-catalogs.js |
| unitNote | 13853 | 1 | — | 0170-catalogs.js |
| conversionChips | 13893 | 13 | — | 0170-catalogs.js |
| nameChips | 13908 | 40 | — | 0170-catalogs.js |
| unitCategory | 13949 | 4 | — | 0170-catalogs.js |
| showSuggest | 13953 | 11 | — | 0170-catalogs.js |
| applySuggest | 13965 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13992 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14034 | 62 | — | 0170-catalogs.js |
| argContext | 14102 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14120 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14157 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14189 | 1 | — | 0180-plot.js |
| topParts | 14191 | 12 | — | 0180-plot.js |
| topEquals | 14204 | 9 | — | 0180-plot.js |
| polarText | 14214 | 1 | — | 0180-plot.js |
| lineItems | 14216 | 28 | — | 0180-plot.js |
| equal2dKey | 14248 | 1 | — | 0180-plot.js |
| equal2dFor | 14249 | 9 | — | 0180-plot.js |
| plotItems | 14258 | 7 | — | 0180-plot.js |
| itemDefines | 14268 | 1 | — | 0180-plot.js |
| boxKind | 14283 | 1 | — | 0180-plot.js |
| tRange | 14285 | 1 | — | 0180-plot.js |
| sampleCurve | 14287 | 28 | — | 0180-plot.js |
| marchCells | 14317 | 48 | — | 0180-plot.js |
| gridAxis | 14365 | 1 | — | 0180-plot.js |
| computeImplicit | 14367 | 50 | — | 0180-plot.js |
| implicitWindow | 14418 | 8 | — | 0180-plot.js |
| shownExpr | 14429 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14441 | 1 | — | 0190-sliders.js |
| fkLetters | 14444 | 4 | — | 0190-sliders.js |
| sliderLetters | 14448 | 10 | — | 0190-sliders.js |
| withSliders | 14459 | 4 | — | 0190-sliders.js |
| sliderOf | 14466 | 9 | — | 0190-sliders.js |
| sliderSet | 14475 | 5 | — | 0190-sliders.js |
| sliderValues | 14480 | 5 | — | 0190-sliders.js |
| sliderShown | 14485 | 1 | — | 0190-sliders.js |
| sliderBox | 14488 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14616 | 22 | — | 0190-sliders.js |
| sliderGif | 14640 | 39 | — | 0190-sliders.js |
| frameWithBand | 14680 | 12 | — | 0190-sliders.js |
| closedCurve | 14694 | 6 | — | 0190-sliders.js |
| selfCrossings | 14706 | 35 | — | 0190-sliders.js |
| crossesItself | 14741 | 40 | — | 0190-sliders.js |
| polarCover | 14790 | 42 | — | 0190-sliders.js |
| overlapShare | 14832 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14872 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14903 | 1 | — | 0190-sliders.js |
| curveValue | 14904 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14925 | 23 | — | 0190-sliders.js |
| computeCurves | 14948 | 12 | — | 0190-sliders.js |
| curvesBox | 14961 | 8 | — | 0190-sliders.js |
| drawCurves | 14969 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14989 | 10 | — | 0190-sliders.js |
| openPlot | 14999 | 213 | — | 0190-sliders.js |
| openPlotWith | 15220 | 30 | — | 0190-sliders.js |
| askEngine | 15255 | 4 | — | 0190-sliders.js |
| askNumber | 15264 | 4 | — | 0190-sliders.js |
| askText | 15270 | 1 | — | 0190-sliders.js |
| withoutC | 15274 | 8 | — | 0190-sliders.js |
| applyPending | 15283 | 45 | — | 0190-sliders.js |
| compute | 15328 | 98 | — | 0190-sliders.js |
| autoView | 15426 | 50 | — | 0190-sliders.js |
| ctlRoom | 15477 | 4 | — | 0190-sliders.js |
| withoutRoom | 15482 | 5 | — | 0190-sliders.js |
| gifRoom | 15488 | 5 | — | 0190-sliders.js |
| niceStep | 15493 | 6 | — | 0190-sliders.js |
| fmt | 15500 | 7 | — | 0190-sliders.js |
| gridValues | 15509 | 8 | — | 0190-sliders.js |
| viewOk | 15518 | 4 | — | 0190-sliders.js |
| draw | 15522 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15633 | 27 | — | 0190-sliders.js |
| shortValue | 15662 | 10 | — | 0190-sliders.js |
| zoom | 15672 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15703 | 134 | — | 0190-sliders.js |
| showPoint | 15837 | 22 | — | 0190-sliders.js |
| setItems | 15860 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15892 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15940 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15941 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15946 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15962 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15966 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15967 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15982 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16011 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16025 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16050 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16112 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16117 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16118 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16120 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16124 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16136 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16150 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16156 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16165 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16191 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16209 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16233 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16245 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16254 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16257 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16259 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16267 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16287 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16310 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16318 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16320 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16334 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16360 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16362 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16368 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16390 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16392 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16412 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16435 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16441 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16448 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16470 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16501 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16507 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16517 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16549 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16569 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16571 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16581 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16599 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16607 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16614 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16631 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16643 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16656 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16658 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16663 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16669 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16670 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16672 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16673 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16680 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16690 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16698 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16750 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16771 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16776 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16784 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16799 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16831 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16900 | 65 | — | 0230-area.js |
| syncAreaBox | 16966 | 8 | — | 0230-area.js |
| setAreaOpen | 16976 | 11 | — | 0230-area.js |
| revToggled | 16989 | 11 | — | 0230-area.js |
| revFailed | 17008 | 6 | — | 0230-area.js |
| revLit | 17014 | 1 | — | 0230-area.js |
| revTo3d | 17015 | 25 | — | 0230-area.js |
| revHint | 17042 | 13 | — | 0230-area.js |
| revReady | 17057 | 7 | — | 0230-area.js |
| buildShapes | 17068 | 27 | — | 0230-area.js |
| buildShapes2d | 17095 | 1 | — | 0230-area.js |
| drawShape2d | 17098 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17110 | 23 | — | 0230-area.js |
| areaG | 17133 | 1 | — | 0230-area.js |
| areaTyped | 17137 | 1 | — | 0230-area.js |
| areaPairChanged | 17138 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17210 | 16 | — | 0230-area.js |
| findCrossings | 17230 | 44 | — | 0230-area.js |
| crossingsOver | 17277 | 12 | — | 0230-area.js |
| short | 17290 | 1 | — | 0230-area.js |
| splitRoots | 17292 | 8 | — | 0230-area.js |
| computeArea | 17303 | 12 | — | 0230-area.js |
| areaNotDrawn | 17316 | 10 | — | 0230-area.js |
| areaKey | 17327 | 4 | — | 0230-area.js |
| showAreaMode | 17331 | 7 | — | 0230-area.js |
| setAreaMode | 17338 | 11 | — | 0230-area.js |
| revealArea | 17350 | 9 | — | 0230-area.js |
| computeAreaOnly | 17360 | 95 | — | 0230-area.js |
| seriesY | 17457 | 11 | — | 0230-area.js |
| drawArea | 17468 | 88 | — | 0230-area.js |
| fmtK | 17557 | 5 | — | 0230-area.js |
| revState | 17563 | 4 | — | 0230-area.js |
| revUndoable | 17567 | 12 | — | 0230-area.js |
| revRestore | 17579 | 7 | — | 0230-area.js |
| revOpen | 17587 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17606 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17607 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17609 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17614 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17626 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17629 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17642 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17657 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17706 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17713 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17720 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17731 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17754 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17775 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17789 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17799 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17803 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17858 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17860 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18006 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18033 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18124 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18270 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18302 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18315 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18331 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18332 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18334 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18346 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18359 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18366 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18370 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18381 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18587 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18604 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18770 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18788 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18791 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18815 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18835 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18842 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18867 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18880 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18946 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19059 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19094 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19107 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19137 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19159 | 1 | — | 0260-volume.js |
| shapeTo3d | 19161 | 7 | — | 0260-volume.js |
| buildVolume3d | 19168 | 146 | — | 0260-volume.js |
| volumeAuto | 19316 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19328 | 7 | — | 0260-volume.js |
| drawSphere | 19337 | 26 | — | 0260-volume.js |
| clearVolume | 19364 | 8 | — | 0260-volume.js |
| setVolumeShade | 19374 | 15 | — | 0260-volume.js |
| solidNow | 19397 | 7 | — | 0260-volume.js |
| showSolidValues | 19404 | 17 | — | 0260-volume.js |
| solidRefresh | 19422 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19427 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19434 | 30 | — | 0260-volume.js |
| volumeSetup | 19465 | 10 | — | 0260-volume.js |
| realRegion | 19485 | 10 | — | 0260-volume.js |
| findRealRegion | 19495 | 58 | — | 0260-volume.js |
| signChanges | 19554 | 9 | — | 0260-volume.js |
| polar | 19563 | 1 | — | 0260-volume.js |
| regionExpr | 19566 | 6 | — | 0260-volume.js |
| regionNumeric | 19574 | 10 | — | 0260-volume.js |
| regionDigits | 19585 | 1 | — | 0260-volume.js |
| regionExact | 19591 | 1 | — | 0260-volume.js |
| regionIntegral | 19594 | 8 | — | 0260-volume.js |
| aboutValue | 19603 | 1 | — | 0260-volume.js |
| computeVolume | 19606 | 32 | — | 0260-volume.js |
| encOffer | 19641 | 9 | — | 0260-volume.js |
| computeSurface | 19652 | 71 | — | 0260-volume.js |
| encD | 19746 | 1 | — | 0260-volume.js |
| encGrid | 19748 | 5 | — | 0260-volume.js |
| encParts | 19754 | 22 | — | 0260-volume.js |
| encEdge | 19778 | 14 | — | 0260-volume.js |
| nearSimples | 19793 | 12 | — | 0260-volume.js |
| nearSimple | 19805 | 1 | — | 0260-volume.js |
| shiftSq | 19807 | 1 | — | 0260-volume.js |
| encValues | 19809 | 1 | — | 0260-volume.js |
| encRound | 19811 | 39 | — | 0260-volume.js |
| encRect | 19852 | 33 | — | 0260-volume.js |
| encSum | 19887 | 28 | — | 0260-volume.js |
| encNumeric | 19917 | 6 | — | 0260-volume.js |
| encText | 19924 | 12 | — | 0260-volume.js |
| encExpr | 19938 | 13 | — | 0260-volume.js |
| encIntegral | 19953 | 20 | — | 0260-volume.js |
| encRegion | 19976 | 34 | — | 0260-volume.js |
| computeEnclosed | 20011 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20101 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20102 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20115 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20127 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20148 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20150 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20250 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20323 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20340 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20340 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20342 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20350 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20365 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20373 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20379 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20414 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20424 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20436 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20520 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20526 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20535 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20614 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20616 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20625 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20650 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20681 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20747 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20767 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20780 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20791 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20792 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20798 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20856 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20857 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20857 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20858 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20859 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20860 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20861 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20898 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20912 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20913 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20919 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20943 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20952 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20987 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20994 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20997 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21004 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21022 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21029 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21057 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21063 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21064 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21254 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21267 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21317 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21325 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21341 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21375 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21393 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21394 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21401 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21407 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21419 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21424 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21439 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21458 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21479 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21529 | 10 | — | 0290-3d-plot-1.js |
| labText | 21540 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21543 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21544 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21555 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21570 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21575 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21594 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21609 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21638 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21640 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21642 | 1 | — | 0290-3d-plot-1.js |
| digits | 21644 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21654 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21658 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21665 | 29 | — | 0290-3d-plot-1.js |
| digText | 21695 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21704 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21706 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21708 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21712 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21724 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21804 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21813 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21829 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21836 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22009 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22036 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22065 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22086 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22098 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22111 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22124 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22182 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22185 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22214 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22292 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22323 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22364 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22409 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22416 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22422 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22431 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22436 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22442 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22443 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22444 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22448 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22449 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22450 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22458 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22510 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22534 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22591 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22621 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22654 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22678 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22685 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22744 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22751 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22962 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22981 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23024 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23027 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23028 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23030 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23034 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23040 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23155 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23204 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23224 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23359 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23372 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23429 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23550 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23715 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23758 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23959 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23980 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23982 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23993 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24012 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24043 | 1 | — | 0310-3d-plot-3.js |
| pp | 24045 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24048 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24055 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24065 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24072 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24110 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24150 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24158 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24165 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24195 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24197 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24204 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24221 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24235 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24310 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24425 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24495 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24524 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24577 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24602 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24661 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24673 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24925 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24929 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25716 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25729 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25750 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25781 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26001 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26002 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26004 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26013 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26014 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26016 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26019 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26020 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26026 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26037 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26038 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26051 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26084 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26098 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26118 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26141 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26165 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26185 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26202 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26207 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26213 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26227 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26228 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26245 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26271 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26285 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26309 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26322 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26349 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26893 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26899 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26903 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26904 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26905 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26911 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26930 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26988 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26992 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26998 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27006 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27019 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27224 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27281 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27284 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27287 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27288 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27289 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27315 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27322 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27334 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27343 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27363 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27386 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27392 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27396 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27415 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27453 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27497 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27531 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27533 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27534 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27540 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27542 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27554 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27567 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27579 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27590 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27609 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27622 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27644 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27651 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27663 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27668 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27713 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27741 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27756 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27804 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28052 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28077 | 14 | — | 0380-user-definitions.js |
| noteNames | 28092 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28111 | 8 | — | 0380-user-definitions.js |
| noArgument | 28120 | 1 | — | 0380-user-definitions.js |
| savedForm | 28122 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28127 | 30 | — | 0380-user-definitions.js |
| renameDef | 28161 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28172 | 5 | — | 0380-user-definitions.js |
| defsNow | 28210 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28216 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28232 | 1 | — | 0380-user-definitions.js |
| openDefs | 28233 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28388 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28396 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28415 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28443 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28453 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28454 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28463 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28474 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28484 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28528 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28549 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28561 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28574 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28587 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28588 | 28 | — | 0400-history-search-selection.js |
| selKey | 28621 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28622 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28646 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28671 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28679 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28708 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28715 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28729 | 15 | — | 0400-history-search-selection.js |
| selMore | 28744 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28817 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28822 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28834 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28835 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28851 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28860 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28890 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28904 | 7 | — | 0410-memory-keys.js |
| showMemory | 28911 | 12 | — | 0410-memory-keys.js |
| memOp | 28929 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28949 | 1 | — | 0410-memory-keys.js |
| memRecall | 28958 | 3 | — | 0410-memory-keys.js |
| memAdd | 28963 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 29034 | 11 | — | 0420-what-is-new.js |
| NEWS_231 | 29045 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 29059 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29076 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29081 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29098 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29108 | 5 | — | 0420-what-is-new.js |
| CARDS | 29115 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29124 | 5 | — | 0420-what-is-new.js |
| closeNews | 29131 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29132 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29176 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29199 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29200 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29203 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29214 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29216 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29244 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29250 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29258 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29263 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29272 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29322 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29324 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29340 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29350 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29360 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29368 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29370 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29391 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29413 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29431 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29440 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29457 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29460 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29466 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29475 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29485 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29496 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29521 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29525 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29532 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29553 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29554 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29568 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29574 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29580 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29595 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29699 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29706 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29734 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29740 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29749 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29756 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29763 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29769 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29774 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29779 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29780 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29781 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29790 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29795 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29806 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29813 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29837 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29840 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29857 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29888 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29898 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29903 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29906 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29909 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29913 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29924 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29943 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30165 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30182 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30184 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30192 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30196 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30203 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30212 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30219 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30226 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30249 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30250 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30254 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30266 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30280 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30342 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30375 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30462 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30475 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30512 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30514 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30516 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30519 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30526 | 1 | — | 0440-everyday-calculations.js |
| grown | 30529 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30531 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30610 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30612 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30651 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30658 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30660 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30661 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30663 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30663 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30665 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30667 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30670 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30674 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30674 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30676 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30677 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30678 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30680 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30682 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30695 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30699 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30700 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30704 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30763 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30773 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30783 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30881 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30955 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31004 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31081 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31125 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31135 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31195 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31202 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31204 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31224 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31225 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31226 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31228 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31231 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31232 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31278 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31293 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31297 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31303 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31309 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31356 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31372 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31374 | 5 | — | 0460-statistics-1.js |
| statNum | 31380 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31395 | 5 | — | 0460-statistics-1.js |
| statVal | 31404 | 4 | — | 0460-statistics-1.js |
| statPlain | 31416 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31427 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31439 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31451 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31464 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31471 | 4 | — | 0460-statistics-1.js |
| statMedian | 31481 | 1 | — | 0460-statistics-1.js |
| statSum | 31485 | 5 | — | 0460-statistics-1.js |
| statOne | 31491 | 17 | — | 0460-statistics-1.js |
| allSame | 31511 | 1 | — | 0460-statistics-1.js |
| statLine | 31514 | 17 | — | 0460-statistics-1.js |
| statR2 | 31533 | 10 | — | 0460-statistics-1.js |
| statModels | 31544 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31661 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31675 | 1 | — | 0460-statistics-1.js |
| notePut | 31676 | 1 | — | 0460-statistics-1.js |
| noteSum | 31677 | 1 | — | 0460-statistics-1.js |
| cellPut | 31680 | 1 | — | 0460-statistics-1.js |
| cellSum | 31681 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31682 | 21 | — | 0460-statistics-1.js |
| slipKey | 31731 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31733 | 155 | — | 0460-statistics-1.js |
| importDecode | 31905 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31923 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31944 | 7 | — | 0460-statistics-1.js |
| importParse | 31952 | 33 | — | 0460-statistics-1.js |
| importFailText | 31985 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31999 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32014 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32090 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32114 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32120 | 2 | — | 0460-statistics-1.js |
| noteWord | 32124 | 1 | — | 0460-statistics-1.js |
| noteUses | 32126 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32140 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32830 | 9 | — | 0470-statistics-2.js |
| DISTS | 32840 | 7 | — | 0470-statistics-2.js |
| distCheck | 32849 | 7 | — | 0470-statistics-2.js |
| distPdf | 32857 | 14 | — | 0470-statistics-2.js |
| distMoments | 32892 | 7 | — | 0470-statistics-2.js |
| distRange | 32899 | 8 | — | 0470-statistics-2.js |
| distExpr | 32913 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32928 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32948 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32991 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33019 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33035 | 8 | — | 0470-statistics-2.js |
| tickNum | 33043 | 1 | — | 0470-statistics-2.js |
| binStep | 33047 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33058 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33060 | 1 | — | 0470-statistics-2.js |
| statsNow | 33066 | 1 | — | 0470-statistics-2.js |
| statsWith | 33073 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33085 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33108 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33122 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33876 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33882 | 5 | — | 0470-statistics-2.js |
| unitKind | 33900 | 1 | — | 0470-statistics-2.js |
| convUnits | 33903 | 1 | — | 0470-statistics-2.js |
| unitShort | 33905 | 1 | — | 0470-statistics-2.js |
| unitName | 33907 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33909 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33910 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33912 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33914 | 4 | — | 0470-statistics-2.js |
| plainText | 33924 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33926 | 6 | — | 0470-statistics-2.js |
| currencySign | 33933 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33940 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33946 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33948 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33951 | 1 | — | 0470-statistics-2.js |
| unitParts | 33953 | 13 | — | 0470-statistics-2.js |
| unitWords | 33967 | 1 | — | 0470-statistics-2.js |
| unitFind | 33969 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33991 | 33 | — | 0470-statistics-2.js |
| openConverter | 34026 | 5 | — | 0470-statistics-2.js |
| convertPane | 34038 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34045 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34507 | 6 | — | 0480-tools-1.js |
| toolTexts | 34518 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34531 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34540 | 4 | — | 0480-tools-1.js |
| toolMoment | 34549 | 1 | — | 0480-tools-1.js |
| toolCopy | 34550 | 1 | — | 0480-tools-1.js |
| toolKeep | 34551 | 1 | — | 0480-tools-1.js |
| toolMemo | 34553 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34554 | 1 | — | 0480-tools-1.js |
| itApi | 34555 | 8 | — | 0480-tools-1.js |
| loadCAD | 34564 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34570 | 4 | — | 0480-tools-1.js |
| cadApi | 34574 | 12 | — | 0480-tools-1.js |
| openCAD | 34586 | 4 | — | 0480-tools-1.js |
| pickCad | 34592 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34617 | 8 | — | 0480-tools-1.js |
| cadArrived | 34625 | 26 | — | 0480-tools-1.js |
| loadAR | 34652 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34655 | 4 | — | 0480-tools-1.js |
| arApi | 34661 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34668 | 3 | — | 0480-tools-1.js |
| loadTech | 34674 | 4 | — | 0480-tools-1.js |
| jsonOf | 34678 | 1 | — | 0480-tools-1.js |
| techApi | 34679 | 23 | — | 0480-tools-1.js |
| openTech | 34702 | 3 | — | 0480-tools-1.js |
| openToolLine | 34706 | 1 | — | 0480-tools-1.js |
| itKindOf | 34711 | 17 | — | 0480-tools-1.js |
| itWork | 34728 | 4 | — | 0480-tools-1.js |
| itPreview | 34733 | 8 | — | 0480-tools-1.js |
| itCommit | 34742 | 13 | — | 0480-tools-1.js |
| updateItBand | 34758 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34774 | 3 | — | 0480-tools-1.js |
| useTool | 34777 | 11 | — | 0480-tools-1.js |
| toolRow | 34788 | 5 | — | 0480-tools-1.js |
| openTools | 34794 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34862 | 2 | — | 0480-tools-1.js |
| PV | 34865 | 23 | — | 0480-tools-1.js |
| PHYS | 34890 | 146 | — | 0480-tools-1.js |
| typedSig | 35038 | 8 | — | 0480-tools-1.js |
| sigRound | 35050 | 17 | — | 0480-tools-1.js |
| unitShow | 35068 | 1 | — | 0480-tools-1.js |
| supNum | 35069 | 1 | — | 0480-tools-1.js |
| unitDim | 35072 | 8 | — | 0480-tools-1.js |
| closedExpr | 35083 | 1 | — | 0480-tools-1.js |
| physValue | 35084 | 16 | — | 0480-tools-1.js |
| physParse | 35101 | 6 | — | 0480-tools-1.js |
| physAsk | 35120 | 1 | — | 0480-tools-1.js |
| physGate | 35122 | 21 | — | 0480-tools-1.js |
| physSolve | 35143 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35195 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35392 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35393 | 1 | — | 0480-tools-1.js |
| prRng | 35396 | 5 | — | 0480-tools-1.js |
| prGcd | 35401 | 1 | — | 0480-tools-1.js |
| prQ | 35402 | 1 | — | 0480-tools-1.js |
| prQtext | 35403 | 1 | — | 0480-tools-1.js |
| prPoly | 35406 | 9 | — | 0480-tools-1.js |
| prMake | 35416 | 75 | — | 0480-tools-1.js |
| prSteps | 35492 | 1 | — | 0480-tools-1.js |
| prAsk | 35493 | 6 | — | 0480-tools-1.js |
| prAnswer | 35500 | 8 | — | 0480-tools-1.js |
| prParts | 35509 | 7 | — | 0480-tools-1.js |
| prJudge | 35517 | 23 | — | 0480-tools-1.js |
| prHint | 35541 | 11 | — | 0480-tools-1.js |
| prRedo | 35552 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35553 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35554 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35558 | 2 | — | 0480-tools-1.js |
| prIsIT | 35560 | 1 | — | 0480-tools-1.js |
| prSub | 35561 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35562 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35563 | 76 | — | 0480-tools-1.js |
| prAskIT | 35639 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35665 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35677 | 18 | — | 0480-tools-1.js |
| prHintIT | 35696 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35724 | 32 | — | 0480-tools-1.js |
| itGoName | 35872 | 6 | — | 0490-tools-2.js |
| itGo | 35878 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35883 | 23 | — | 0490-tools-2.js |
| openITIndex | 35906 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35920 | 13 | — | 0490-tools-2.js |
| prPrint | 35933 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35943 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36053 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36137 | 1 | — | 0490-tools-2.js |
| cardOf | 36146 | 1 | — | 0490-tools-2.js |
| levelName | 36147 | 1 | — | 0490-tools-2.js |
| openLearn | 36148 | 31 | — | 0490-tools-2.js |
| cardGraph | 36180 | 37 | — | 0490-tools-2.js |
| cardExample | 36221 | 18 | — | 0490-tools-2.js |
| cardSection | 36239 | 1 | — | 0490-tools-2.js |
| symLearned | 36256 | 1 | — | 0490-tools-2.js |
| symDictInto | 36257 | 25 | — | 0490-tools-2.js |
| symExample | 36286 | 7 | — | 0490-tools-2.js |
| symSlider | 36294 | 28 | — | 0490-tools-2.js |
| openSymCard | 36323 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36350 | 33 | — | 0490-tools-2.js |
| openCard | 36384 | 34 | — | 0490-tools-2.js |
| autoArgs | 36419 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36420 | 27 | — | 0490-tools-2.js |
| keyWhere | 36451 | 8 | — | 0490-tools-2.js |
| howShown | 36459 | 1 | — | 0490-tools-2.js |
| howGo | 36460 | 1 | — | 0490-tools-2.js |
| howRow | 36461 | 9 | — | 0490-tools-2.js |
| cardForLine | 36471 | 24 | — | 0490-tools-2.js |
| cardKeys | 36496 | 1 | — | 0490-tools-2.js |
| cardHow | 36501 | 7 | — | 0490-tools-2.js |
| lsE | 36509 | 1 | — | 0490-tools-2.js |
| lsS | 36510 | 1 | — | 0490-tools-2.js |
| ownText | 36512 | 1 | — | 0490-tools-2.js |
| lessonFill | 36523 | 10 | — | 0490-tools-2.js |
| prHow | 36535 | 1 | — | 0490-tools-2.js |
| unitSheet | 36538 | 10 | — | 0490-tools-2.js |
| newestLine | 36551 | 1 | — | 0490-tools-2.js |
| openToolId | 36552 | 1 | — | 0490-tools-2.js |
| open3dTry | 36560 | 7 | — | 0490-tools-2.js |
| needLine | 36567 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36568 | 36 | — | 0490-tools-2.js |
| openAppCard | 36604 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36623 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36628 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36636 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36648 | 8 | — | 0500-lists.js |
| openLists | 36656 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36680 | 2 | — | 0510-result-actions.js |
| copyActs | 36682 | 1 | — | 0510-result-actions.js |
| valueSheet | 36683 | 6 | — | 0510-result-actions.js |
| resultSheet | 36697 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36710 | 7 | — | 0510-result-actions.js |
| keepResult | 36725 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36735 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36911 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37119 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37161 | 1 | — | 0520-settings.js |
| updateChips | 37162 | 12 | — | 0520-settings.js |
| fitBar | 37182 | 6 | — | 0520-settings.js |
| fitEntry | 37207 | 28 | — | 0520-settings.js |
| fieldInSight | 37237 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37247 | 10 | — | 0520-settings.js |
| precisionOther | 37258 | 6 | — | 0520-settings.js |
| cycle | 37264 | 7 | — | 0520-settings.js |
| quickNow | 37275 | 1 | — | 0520-settings.js |
| quickSheet | 37276 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37298 | 6 | — | 0520-settings.js |
| saveSettings | 37309 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37327 | 5 | — | 0530-about.js |
| shareApp | 37333 | 6 | — | 0530-about.js |
| sendFeedback | 37341 | 9 | — | 0530-about.js |
| openAbout | 37350 | 53 | — | 0530-about.js |
| loadLicenses | 37404 | 10 | — | 0530-about.js |
| openLicenses | 37414 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37443 | 1 | — | 0540-pro.js |
| proPrompt | 37449 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37486 | 5 | — | 0540-pro.js |
| openTerms | 37494 | 1 | — | 0540-pro.js |
| cautionLine | 37500 | 4 | — | 0540-pro.js |
| joinSentences | 37505 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37510 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37522 | 1 | — | 0540-pro.js |
| PRO_LINE | 37524 | 24 | — | 0540-pro.js |
| PRO_INFO | 37549 | 32 | — | 0540-pro.js |
| proFeatures | 37585 | 7 | — | 0540-pro.js |
| proIco | 37615 | 6 | — | 0540-pro.js |
| freeFeatures | 37622 | 6 | — | 0540-pro.js |
| openPro | 37628 | 7 | — | 0540-pro.js |
| proStrip | 37639 | 18 | — | 0540-pro.js |
| fillPro | 37657 | 78 | — | 0540-pro.js |
| buyPro | 37735 | 4 | — | 0540-pro.js |
| restorePro | 37739 | 5 | — | 0540-pro.js |
| proChanged | 37745 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37761 | 30 | — | 0550-export.js |
| plainNumber | 37796 | 4 | — | 0550-export.js |
| clearHistImport | 37808 | 4 | histImport | 0550-export.js |
| importHistory | 37812 | 6 | histImport | 0550-export.js |
| csvContext | 37833 | 6 | — | 0550-export.js |
| readContext | 37839 | 13 | — | 0550-export.js |
| mapSnapshot | 37852 | 1 | — | 0550-export.js |
| fitFormOk | 37857 | 1 | — | 0550-export.js |
| histArith | 37858 | 1 | — | 0550-export.js |
| histValueOk | 37859 | 1 | — | 0550-export.js |
| saysExact | 37862 | 1 | — | 0550-export.js |
| keptValueOk | 37863 | 1 | — | 0550-export.js |
| histDec | 37871 | 1 | — | 0550-export.js |
| histKindCell | 37879 | 1 | — | 0550-export.js |
| histValueCell | 37887 | 1 | — | 0550-export.js |
| histSolFits | 37890 | 9 | — | 0550-export.js |
| histValueFits | 37902 | 21 | — | 0550-export.js |
| histToolFromFile | 37927 | 15 | — | 0550-export.js |
| exprForm | 37946 | 1 | — | 0550-export.js |
| histKeyExpr | 37947 | 1 | — | 0550-export.js |
| histFromComma | 37949 | 7 | — | 0550-export.js |
| histFromFile | 37960 | 6 | — | 0550-export.js |
| histExprFromFile | 37969 | 4 | — | 0550-export.js |
| histMinute | 37975 | 1 | — | 0550-export.js |
| histFileSame | 37988 | 23 | — | 0550-export.js |
| histAnswerKey | 38014 | 6 | — | 0550-export.js |
| histSameLine | 38023 | 2 | — | 0550-export.js |
| renumberRead | 38029 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38044 | 6 | — | 0550-export.js |
| parseHistoryFile | 38051 | 98 | — | 0550-export.js |
| histCsvKey | 38174 | 1 | — | 0550-export.js |
| readHistoryFile | 38183 | 85 | histPinned | 0550-export.js |
| historyFileText | 38272 | 1 | — | 0550-export.js |
| exportHistory | 38275 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38299 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38304 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38312 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38322 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38328 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38337 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38355 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38385 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38408 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38420 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38431 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38469 | 7 | — | 0570-back-pause.js |
| resetKeys | 38480 | 5 | — | 0570-back-pause.js |
| resetSheet | 38485 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38510 | 12 | — | 0570-back-pause.js |
| undoReady | 38524 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38528 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38530 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38533 | 7 | — | 0570-back-pause.js |
| resetAll | 38540 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38570 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38579 | 23 | — | 0570-back-pause.js |
| defsOf | 38602 | 1 | — | 0570-back-pause.js |
| namesGone | 38604 | 10 | — | 0570-back-pause.js |
| putBackLater | 38617 | 7 | — | 0570-back-pause.js |
| lostSheet | 38626 | 10 | — | 0570-back-pause.js |
| resetUndo | 38636 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38697 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38706 | 4 | — | 0570-back-pause.js |
| plainObj | 38710 | 1 | — | 0570-back-pause.js |
| keptInner | 38712 | 1 | — | 0570-back-pause.js |
| nameOk | 38714 | 1 | — | 0570-back-pause.js |
| textOk | 38715 | 1 | — | 0570-back-pause.js |
| defVarOk | 38716 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38717 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38720 | 2 | — | 0570-back-pause.js |
| backupValue | 38723 | 57 | — | 0570-back-pause.js |
| backupCheck | 38783 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38832 | 4 | — | 0570-back-pause.js |
| utf8Size | 38857 | 10 | — | 0570-back-pause.js |
| megabytes | 38867 | 1 | — | 0570-back-pause.js |
| groupedInt | 38868 | 1 | — | 0570-back-pause.js |
| backupOver | 38870 | 35 | — | 0570-back-pause.js |
| backupData | 38906 | 24 | — | 0570-back-pause.js |
| backupExport | 38930 | 31 | — | 0570-back-pause.js |
| backupSaved | 38962 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38976 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38994 | 13 | — | 0570-back-pause.js |
| backupArrived | 39008 | 7 | — | 0570-back-pause.js |
| backupSheet | 39016 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39046 | 1 | — | 0570-back-pause.js |
| defineEach | 39048 | 13 | — | 0570-back-pause.js |
| backupApply | 39061 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39112 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39113 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39146 | 3 | — | 0580-boot.js |
| activeSkin | 39149 | 1 | — | 0580-boot.js |
| skinFace | 39151 | 6 | — | 0580-boot.js |
| openSettingAt | 39158 | 8 | — | 0580-boot.js |
| openThemes | 39167 | 5 | — | 0580-boot.js |
| closeSkinTip | 39177 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39178 | 21 | skinTip | 0580-boot.js |
| tellBars | 39202 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39212 | 7 | — | 0580-boot.js |
| addKeyHint | 39220 | 4 | — | 0580-boot.js |
| syncKeyHints | 39224 | 6 | — | 0580-boot.js |
| fitKeyHints | 39232 | 13 | — | 0580-boot.js |
| applyTheme | 39246 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39277 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39302 | 19 | — | 0580-boot.js |
| chooseLanguage | 39324 | 5 | — | 0580-boot.js |
| langAutoLabel | 39330 | 5 | — | 0580-boot.js |
| langAutoNote | 39335 | 1 | — | 0580-boot.js |
| setLanguage | 39336 | 27 | — | 0580-boot.js |
| laterScript | 39392 | 23 | — | 0580-boot.js |
| holdTaps | 39417 | 18 | — | 0580-boot.js |
| readKatex | 39436 | 19 | — | 0580-boot.js |
| afterStart | 39456 | 1 | — | 0580-boot.js |
| boot | 39457 | 33 | — | 0580-boot.js |
| startEngine | 39492 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39494 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39539 | 7 | — | 0580-boot.js |
