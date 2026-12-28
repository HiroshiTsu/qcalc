# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,548、ページの関数の一番上の関数 1,815、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24908 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33101 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32119 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26328 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5869 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34024 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24652 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27783 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29922 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14978 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36890 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18360 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26998 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23737 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9856 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21043 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35174 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22730 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21815 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18583 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12380 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23529 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31712 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28212 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19147 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34869 | 146 | tools | 0480-tools-1.js |
| revShells | 17839 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18103 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5165 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15682 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12550 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1930 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2925 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1751 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11598 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1937 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2430 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28393 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8964 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2892 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28506 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31991 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1934 | 60 | 2 | keepLine, releaseKept |
| histSel | 1911 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1939 | 8 | 2 | liveCell, liveCellOff |
| page | 2221 | 8 | 2 | setPage, settingsChanged |
| sugData | 13718 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1913 | 5 | 2 | memAdd, memOp |
| backupTip | 39090 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1911 | 4 | 2 | closeNews, showNews |
| fromBand | 1940 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5791 | 4 | 2 | commit, commitWork |
| stopping | 5791 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39155 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1911 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1939 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2010 | 2 | 2 | autoFold, foldKeys |
| refitT | 902 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 988 | 1 | 2 | openSettings, saveSettings |
| livePending | 1938 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3696 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5791 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13039 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13718 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37784 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38398 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29338 | 4 | 1 | digitsMark |
| histReveal | 1943 | 3 | 1 | revealHistLine |
| pinch | 2070 | 3 | 1 | bindPinch |
| engineName | 37296 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1938 | 2 | 1 | showPreview |
| progEl | 2602 | 2 | 1 | progBand |
| rpnEl | 2802 | 2 | 1 | rpnPaint |
| previewTimer | 3696 | 2 | 1 | exprChanged |
| busyTimer | 5791 | 2 | 1 | commitWork |
| flashTimer | 6162 | 2 | 1 | flashRecorded |
| iRad | 16093 | 2 | 1 | computeCurveSolid |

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
| syncTyping | 3727 | 1 | — | 0090-elements-2.js |
| exprChanged | 3728 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3749 | 1 | — | 0090-elements-2.js |
| asRead | 3750 | 1 | — | 0090-elements-2.js |
| treeProblem | 3758 | 28 | — | 0090-elements-2.js |
| isOpen | 3787 | 1 | — | 0090-elements-2.js |
| updateMathView | 3791 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3824 | 9 | — | 0090-elements-2.js |
| mathMarks | 3836 | 9 | — | 0090-elements-2.js |
| naturalSource | 3851 | 8 | — | 0090-elements-2.js |
| revealAt | 3859 | 10 | — | 0090-elements-2.js |
| revealIn | 3870 | 5 | — | 0090-elements-2.js |
| inputNotes | 3921 | 72 | — | 0090-elements-2.js |
| withNotes | 3995 | 10 | — | 0090-elements-2.js |
| previewFor | 4007 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4032 | 9 | — | 0090-elements-2.js |
| previewRefs | 4044 | 9 | — | 0090-elements-2.js |
| stopPreview | 4055 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4056 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4095 | 17 | — | 0090-elements-2.js |
| resultOf | 4114 | 1 | — | 0090-elements-2.js |
| shownText | 4115 | 6 | — | 0090-elements-2.js |
| displayResult | 4121 | 7 | — | 0090-elements-2.js |
| typedAgain | 4132 | 5 | — | 0090-elements-2.js |
| copyResultText | 4137 | 5 | — | 0090-elements-2.js |
| latexOf | 4145 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4179 | 20 | — | 0090-elements-2.js |
| ungroupText | 4201 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4207 | 4 | — | 0090-elements-2.js |
| resultText | 4211 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4222 | 40 | — | 0090-elements-2.js |
| supText | 4275 | 1 | — | 0090-elements-2.js |
| topApprox | 4277 | 13 | — | 0090-elements-2.js |
| answerWords | 4293 | 6 | — | 0090-elements-2.js |
| resultLines | 4300 | 7 | — | 0090-elements-2.js |
| hasUnits | 4308 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4316 | 7 | — | 0090-elements-2.js |
| numberNodes | 4326 | 41 | — | 0090-elements-2.js |
| plainInto | 4368 | 14 | — | 0090-elements-2.js |
| groupText | 4388 | 14 | — | 0090-elements-2.js |
| mathWords | 4406 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4470 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4501 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4538 | 7 | — | 0090-elements-2.js |
| showResult | 4545 | 20 | — | 0090-elements-2.js |
| showReply | 4565 | 1 | — | 0090-elements-2.js |
| fitLines | 4568 | 34 | — | 0090-elements-2.js |
| isMathWord | 4605 | 1 | — | 0090-elements-2.js |
| mathResult | 4608 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4822 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4823 | 6 | — | 0090-elements-2.js |
| argName | 4909 | 8 | — | 0090-elements-2.js |
| argNames | 4917 | 1 | — | 0090-elements-2.js |
| kindText | 4918 | 7 | — | 0090-elements-2.js |
| localMessage | 4927 | 16 | — | 0090-elements-2.js |
| sayable | 4951 | 1 | — | 0090-elements-2.js |
| POLE | 4952 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4953 | 1 | — | 0090-elements-2.js |
| typedCall | 4955 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4959 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4970 | 1 | — | 0100-giac-1.js |
| casKind | 4974 | 4 | — | 0100-giac-1.js |
| lateReply | 4978 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4980 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4993 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4994 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5004 | 7 | — | 0100-giac-1.js |
| casHint | 5012 | 13 | — | 0100-giac-1.js |
| casLoad | 5028 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5032 | 9 | — | 0100-giac-1.js |
| casFailText | 5043 | 1 | — | 0100-giac-1.js |
| casPlain | 5050 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5051 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5056 | 6 | — | 0100-giac-1.js |
| casChecks | 5065 | 1 | — | 0100-giac-1.js |
| casSame | 5066 | 1 | — | 0100-giac-1.js |
| casClose | 5066 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5067 | 1 | — | 0100-giac-1.js |
| casCheck | 5067 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5074 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5104 | 21 | — | 0100-giac-1.js |
| casAngled | 5130 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5136 | 16 | — | 0100-giac-1.js |
| casSigned | 5155 | 9 | — | 0100-giac-1.js |
| casTry | 5165 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5313 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5336 | 65 | — | 0100-giac-1.js |
| whyNone | 5402 | 6 | — | 0100-giac-1.js |
| topArgs | 5409 | 10 | — | 0100-giac-1.js |
| orderNote | 5421 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5424 | 1 | — | 0100-giac-1.js |
| engineForm | 5425 | 1 | — | 0100-giac-1.js |
| exactAgain | 5436 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5447 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5485 | 15 | — | 0100-giac-1.js |
| quantityName | 5500 | 1 | — | 0100-giac-1.js |
| dimText | 5502 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5514 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5524 | 11 | — | 0100-giac-1.js |
| targetOf | 5536 | 19 | — | 0100-giac-1.js |
| dimSum | 5556 | 1 | — | 0100-giac-1.js |
| powersOf | 5557 | 1 | — | 0100-giac-1.js |
| sourceOf | 5559 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5578 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5579 | 1 | — | 0100-giac-1.js |
| otherKind | 5580 | 1 | — | 0100-giac-1.js |
| nearKind | 5583 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5641 | 25 | — | 0100-giac-1.js |
| showPreview | 5674 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5686 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5687 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5688 | 39 | — | 0100-giac-1.js |
| inchHint | 5730 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5744 | 1 | — | 0100-giac-1.js |
| symbolNote | 5747 | 21 | — | 0100-giac-1.js |
| inNote | 5769 | 4 | — | 0100-giac-1.js |
| inchNote | 5773 | 10 | — | 0100-giac-1.js |
| cutMessage | 5784 | 6 | — | 0100-giac-1.js |
| STARTING | 5791 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5806 | 1 | — | 0100-giac-1.js |
| fieldStep | 5807 | 1 | — | 0100-giac-1.js |
| later | 5808 | 1 | — | 0100-giac-1.js |
| waits | 5809 | 1 | — | 0100-giac-1.js |
| commit | 5830 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5849 | 5 | — | 0100-giac-1.js |
| unanswered | 5856 | 7 | — | 0100-giac-1.js |
| exactCame | 5866 | 3 | — | 0100-giac-1.js |
| commitWork | 5869 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6154 | 1 | — | 0100-giac-1.js |
| keptStale | 6155 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6159 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6163 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6174 | 11 | — | 0100-giac-1.js |
| keepLine | 6185 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6226 | 20 | — | 0100-giac-1.js |
| releaseKept | 6248 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6280 | 1 | — | 0100-giac-1.js |
| keptCut | 6287 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6338 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6363 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6396 | 16 | — | 0100-giac-1.js |
| definitionKept | 6414 | 23 | — | 0100-giac-1.js |
| definitionMade | 6437 | 11 | — | 0100-giac-1.js |
| setInput | 6448 | 12 | — | 0100-giac-1.js |
| hasAns | 6466 | 1 | — | 0110-giac-2.js |
| ansResolved | 6467 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6488 | 7 | — | 0110-giac-2.js |
| announce | 6520 | 7 | — | 0110-giac-2.js |
| formBoxes | 6553 | 1 | — | 0110-giac-2.js |
| cfRow | 6555 | 1 | — | 0110-giac-2.js |
| cfCol | 6556 | 1 | — | 0110-giac-2.js |
| cfOp | 6557 | 1 | — | 0110-giac-2.js |
| cfBig | 6558 | 1 | — | 0110-giac-2.js |
| cfT | 6559 | 1 | — | 0110-giac-2.js |
| cfLbl | 6560 | 1 | — | 0110-giac-2.js |
| textWidth | 6660 | 1 | — | 0110-giac-2.js |
| cfTeX | 6662 | 1 | — | 0110-giac-2.js |
| renderTeX | 6663 | 4 | — | 0110-giac-2.js |
| scanBox | 6671 | 11 | — | 0110-giac-2.js |
| boxText | 6683 | 5 | — | 0110-giac-2.js |
| asUnknown | 6691 | 5 | — | 0110-giac-2.js |
| formUnknown | 6699 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6701 | 9 | — | 0110-giac-2.js |
| formVar | 6711 | 5 | — | 0110-giac-2.js |
| formValue | 6716 | 10 | — | 0110-giac-2.js |
| eqNames | 6727 | 4 | — | 0110-giac-2.js |
| countEq | 6731 | 1 | — | 0110-giac-2.js |
| formProblems | 6733 | 36 | — | 0110-giac-2.js |
| formMissing | 6770 | 9 | — | 0110-giac-2.js |
| openForm | 6780 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6903 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6965 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6989 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7039 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7043 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7078 | 7 | — | 0110-giac-2.js |
| showCellPos | 7085 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7090 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7119 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7129 | 1 | — | 0110-giac-2.js |
| buildEquations | 7130 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7164 | 2 | — | 0110-giac-2.js |
| removeEquation | 7166 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7177 | 6 | — | 0110-giac-2.js |
| eqSide | 7184 | 5 | — | 0110-giac-2.js |
| solveExpr | 7189 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7203 | 4 | — | 0110-giac-2.js |
| closeForm | 7207 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7219 | 4 | — | 0110-giac-2.js |
| focusBox | 7226 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7235 | 11 | — | 0110-giac-2.js |
| formEnter | 7249 | 17 | — | 0110-giac-2.js |
| formChanged | 7266 | 68 | — | 0110-giac-2.js |
| revealResult | 7338 | 14 | — | 0110-giac-2.js |
| formInsert | 7353 | 17 | — | 0110-giac-2.js |
| formCalculate | 7370 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7403 | 8 | — | 0110-giac-2.js |
| formRestore | 7411 | 8 | — | 0110-giac-2.js |
| formRemember | 7420 | 19 | — | 0110-giac-2.js |
| keepDraft | 7442 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7447 | 5 | — | 0110-giac-2.js |
| formStep | 7453 | 14 | — | 0110-giac-2.js |
| formClear | 7467 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7478 | 23 | — | 0110-giac-2.js |
| matrixCells | 7502 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7512 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7525 | 8 | — | 0110-giac-2.js |
| tableIn | 7542 | 18 | — | 0110-giac-2.js |
| splitRow | 7560 | 1 | — | 0110-giac-2.js |
| pasteValue | 7576 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7584 | 10 | — | 0110-giac-2.js |
| pastedValues | 7595 | 7 | — | 0110-giac-2.js |
| pastedCells | 7603 | 8 | — | 0110-giac-2.js |
| pasteText | 7613 | 6 | — | 0110-giac-2.js |
| clipApi | 7622 | 1 | — | 0110-giac-2.js |
| clipShow | 7625 | 4 | — | 0110-giac-2.js |
| clipLook | 7629 | 8 | — | 0110-giac-2.js |
| clipPaste | 7637 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7650 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7719 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7728 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7757 | 27 | — | 0110-giac-2.js |
| parseBlock | 7785 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7799 | 21 | — | 0110-giac-2.js |
| formPaste | 7820 | 28 | — | 0110-giac-2.js |
| splitTop | 7850 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7861 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7904 | 9 | — | 0110-giac-2.js |
| hasX | 7919 | 1 | — | 0110-giac-2.js |
| r6 | 7920 | 1 | — | 0110-giac-2.js |
| eqVars | 7921 | 4 | — | 0110-giac-2.js |
| formGraphable | 7925 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7945 | 12 | — | 0110-giac-2.js |
| around | 7957 | 1 | — | 0110-giac-2.js |
| pairText | 7959 | 1 | — | 0110-giac-2.js |
| formGraph | 7960 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8044 | 11 | — | 0120-giac-3.js |
| plotSystem | 8056 | 15 | — | 0120-giac-3.js |
| matrixRows | 8082 | 15 | — | 0120-giac-3.js |
| graphRoute | 8097 | 39 | — | 0120-giac-3.js |
| graphOf | 8136 | 23 | — | 0120-giac-3.js |
| graphLabel | 8160 | 2 | — | 0120-giac-3.js |
| plottable | 8167 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8176 | 1 | — | 0120-giac-3.js |
| beforeClose | 8178 | 4 | — | 0120-giac-3.js |
| selectBox | 8184 | 17 | — | 0120-giac-3.js |
| firstPart | 8203 | 1 | — | 0120-giac-3.js |
| referenceParts | 8217 | 1 | — | 0120-giac-3.js |
| referenceText | 8218 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8219 | 1 | — | 0120-giac-3.js |
| lineRefs | 8221 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8222 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8249 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8271 | 1 | — | 0120-giac-3.js |
| asValue | 8274 | 1 | — | 0120-giac-3.js |
| refsPut | 8276 | 23 | — | 0120-giac-3.js |
| putAns | 8305 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8316 | 1 | — | 0120-giac-3.js |
| isOwnName | 8327 | 1 | — | 0120-giac-3.js |
| ansApart | 8328 | 1 | — | 0120-giac-3.js |
| ansFixed | 8329 | 12 | — | 0120-giac-3.js |
| ansNot | 8341 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8355 | 1 | — | 0120-giac-3.js |
| hasConstant | 8388 | 4 | — | 0120-giac-3.js |
| rowValue | 8393 | 9 | — | 0120-giac-3.js |
| wrapValue | 8407 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8410 | 7 | — | 0120-giac-3.js |
| roundHowText | 8418 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8424 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8430 | 1 | — | 0120-giac-3.js |
| sureZeros | 8435 | 6 | — | 0120-giac-3.js |
| endsOf | 8442 | 4 | — | 0120-giac-3.js |
| farFrom | 8447 | 8 | — | 0120-giac-3.js |
| halfUlp | 8456 | 1 | — | 0120-giac-3.js |
| keptValue | 8464 | 11 | — | 0120-giac-3.js |
| applyUnc | 8477 | 1 | — | 0120-giac-3.js |
| settlePM | 8482 | 1 | — | 0120-giac-3.js |
| settleUnc | 8487 | 24 | — | 0120-giac-3.js |
| pmRight | 8528 | 1 | — | 0120-giac-3.js |
| lossKind | 8529 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8544 | 1 | — | 0120-giac-3.js |
| lossFound | 8548 | 18 | — | 0120-giac-3.js |
| settleLoss | 8568 | 35 | — | 0120-giac-3.js |
| lossPreview | 8605 | 6 | — | 0120-giac-3.js |
| decParts | 8613 | 1 | — | 0120-giac-3.js |
| sigDigits | 8615 | 1 | — | 0120-giac-3.js |
| roundSig | 8617 | 1 | — | 0120-giac-3.js |
| decAgree | 8619 | 1 | — | 0120-giac-3.js |
| curPrecision | 8621 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8625 | 1 | — | 0120-giac-3.js |
| ansBack | 8641 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8659 | 1 | — | 0120-giac-3.js |
| bigGet | 8665 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8668 | 1 | — | 0120-giac-3.js |
| bigTried | 8669 | 1 | — | 0120-giac-3.js |
| hpGet | 8670 | 1 | — | 0120-giac-3.js |
| selUnc | 8674 | 5 | — | 0120-giac-3.js |
| lineUsable | 8680 | 1 | — | 0120-giac-3.js |
| refApprox | 8682 | 7 | — | 0120-giac-3.js |
| refineRefs | 8693 | 36 | — | 0120-giac-3.js |
| askExact | 8739 | 8 | — | 0120-giac-3.js |
| askValue | 8747 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8763 | 23 | — | 0120-giac-3.js |
| knowSure | 8788 | 26 | — | 0120-giac-3.js |
| sureRefs | 8815 | 6 | — | 0120-giac-3.js |
| lineAgain | 8826 | 1 | — | 0120-giac-3.js |
| ungrouped | 8827 | 1 | — | 0120-giac-3.js |
| bigExact | 8828 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8869 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8881 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8887 | 4 | — | 0120-giac-3.js |
| insertResult | 8892 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8931 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8940 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8942 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8948 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8949 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8957 | 1 | — | 0120-giac-3.js |
| renderHistory | 8965 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9004 | 6 | — | 0120-giac-3.js |
| drawOlder | 9010 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9028 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9032 | 12 | — | 0120-giac-3.js |
| historyItem | 9045 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9108 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9134 | 16 | — | 0120-giac-3.js |
| oneItems | 9157 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9158 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9159 | 11 | — | 0120-giac-3.js |
| oneLines | 9170 | 14 | — | 0120-giac-3.js |
| edgeFade | 9186 | 6 | — | 0120-giac-3.js |
| fadeSel | 9196 | 1 | — | 0120-giac-3.js |
| fadesIn | 9197 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9210 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9223 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9254 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9306 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9307 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9315 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9350 | 1 | — | 0120-giac-3.js |
| historyMenu | 9351 | 93 | — | 0120-giac-3.js |
| functionOfX | 9446 | 8 | — | 0120-giac-3.js |
| outerParens | 9455 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9470 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9529 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9539 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9551 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9566 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9571 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9584 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9586 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9599 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9602 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9623 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9629 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9630 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9637 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9667 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9668 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9672 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9690 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9808 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9856 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10047 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10109 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10144 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10165 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11279 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11293 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11296 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11302 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11303 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11320 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11324 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11325 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11337 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11347 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11409 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11449 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11582 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11624 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11631 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11632 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11644 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11645 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11646 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11647 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11653 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11679 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11693 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11700 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11716 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11785 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11827 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11836 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11845 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11854 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11864 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11880 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11888 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11894 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11910 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11915 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11927 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11928 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11930 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11933 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11939 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11952 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11953 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11955 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11962 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11983 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11994 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12005 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12026 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12036 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12046 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12053 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12061 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12062 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12111 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12115 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12125 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12174 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12192 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12193 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12194 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12195 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12198 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12203 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12210 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12213 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12226 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12228 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12239 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12247 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12275 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12277 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12291 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12307 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12341 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12355 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12362 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12363 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12375 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12380 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12542 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12552 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12570 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12579 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12600 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12606 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12627 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12633 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12643 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12658 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12690 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12695 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12734 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12764 | 4 | — | 0150-a-line-of-the.js |
| layers | 12768 | 17 | — | 0150-a-line-of-the.js |
| panel | 12787 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12832 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12907 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12915 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12932 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12983 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13013 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13040 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13045 | 14 | — | 0160-examples.js |
| runStarter | 13059 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13069 | 1 | — | 0160-examples.js |
| useExample | 13211 | 4 | — | 0160-examples.js |
| openExamples | 13215 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13251 | 8 | — | 0170-catalogs.js |
| readCatalog | 13266 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13332 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13340 | 7 | — | 0170-catalogs.js |
| catName | 13388 | 1 | — | 0170-catalogs.js |
| openCatalog | 13558 | 67 | — | 0170-catalogs.js |
| localName | 13630 | 8 | — | 0170-catalogs.js |
| catalogRow | 13638 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13678 | 6 | — | 0170-catalogs.js |
| argSep | 13686 | 1 | — | 0170-catalogs.js |
| syntaxText | 13687 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13698 | 4 | — | 0170-catalogs.js |
| useItem | 13702 | 5 | — | 0170-catalogs.js |
| unitText | 13745 | 5 | — | 0170-catalogs.js |
| loadSugData | 13750 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13757 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13785 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13801 | 15 | — | 0170-catalogs.js |
| unitsIn | 13818 | 14 | — | 0170-catalogs.js |
| unitNote | 13832 | 1 | — | 0170-catalogs.js |
| conversionChips | 13872 | 13 | — | 0170-catalogs.js |
| nameChips | 13887 | 40 | — | 0170-catalogs.js |
| unitCategory | 13928 | 4 | — | 0170-catalogs.js |
| showSuggest | 13932 | 11 | — | 0170-catalogs.js |
| applySuggest | 13944 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13971 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14013 | 62 | — | 0170-catalogs.js |
| argContext | 14081 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14099 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14136 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14168 | 1 | — | 0180-plot.js |
| topParts | 14170 | 12 | — | 0180-plot.js |
| topEquals | 14183 | 9 | — | 0180-plot.js |
| polarText | 14193 | 1 | — | 0180-plot.js |
| lineItems | 14195 | 28 | — | 0180-plot.js |
| equal2dKey | 14227 | 1 | — | 0180-plot.js |
| equal2dFor | 14228 | 9 | — | 0180-plot.js |
| plotItems | 14237 | 7 | — | 0180-plot.js |
| itemDefines | 14247 | 1 | — | 0180-plot.js |
| boxKind | 14262 | 1 | — | 0180-plot.js |
| tRange | 14264 | 1 | — | 0180-plot.js |
| sampleCurve | 14266 | 28 | — | 0180-plot.js |
| marchCells | 14296 | 48 | — | 0180-plot.js |
| gridAxis | 14344 | 1 | — | 0180-plot.js |
| computeImplicit | 14346 | 50 | — | 0180-plot.js |
| implicitWindow | 14397 | 8 | — | 0180-plot.js |
| shownExpr | 14408 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14420 | 1 | — | 0190-sliders.js |
| fkLetters | 14423 | 4 | — | 0190-sliders.js |
| sliderLetters | 14427 | 10 | — | 0190-sliders.js |
| withSliders | 14438 | 4 | — | 0190-sliders.js |
| sliderOf | 14445 | 9 | — | 0190-sliders.js |
| sliderSet | 14454 | 5 | — | 0190-sliders.js |
| sliderValues | 14459 | 5 | — | 0190-sliders.js |
| sliderShown | 14464 | 1 | — | 0190-sliders.js |
| sliderBox | 14467 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14595 | 22 | — | 0190-sliders.js |
| sliderGif | 14619 | 39 | — | 0190-sliders.js |
| frameWithBand | 14659 | 12 | — | 0190-sliders.js |
| closedCurve | 14673 | 6 | — | 0190-sliders.js |
| selfCrossings | 14685 | 35 | — | 0190-sliders.js |
| crossesItself | 14720 | 40 | — | 0190-sliders.js |
| polarCover | 14769 | 42 | — | 0190-sliders.js |
| overlapShare | 14811 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14851 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14882 | 1 | — | 0190-sliders.js |
| curveValue | 14883 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14904 | 23 | — | 0190-sliders.js |
| computeCurves | 14927 | 12 | — | 0190-sliders.js |
| curvesBox | 14940 | 8 | — | 0190-sliders.js |
| drawCurves | 14948 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14968 | 10 | — | 0190-sliders.js |
| openPlot | 14978 | 213 | — | 0190-sliders.js |
| openPlotWith | 15199 | 30 | — | 0190-sliders.js |
| askEngine | 15234 | 4 | — | 0190-sliders.js |
| askNumber | 15243 | 4 | — | 0190-sliders.js |
| askText | 15249 | 1 | — | 0190-sliders.js |
| withoutC | 15253 | 8 | — | 0190-sliders.js |
| applyPending | 15262 | 45 | — | 0190-sliders.js |
| compute | 15307 | 98 | — | 0190-sliders.js |
| autoView | 15405 | 50 | — | 0190-sliders.js |
| ctlRoom | 15456 | 4 | — | 0190-sliders.js |
| withoutRoom | 15461 | 5 | — | 0190-sliders.js |
| gifRoom | 15467 | 5 | — | 0190-sliders.js |
| niceStep | 15472 | 6 | — | 0190-sliders.js |
| fmt | 15479 | 7 | — | 0190-sliders.js |
| gridValues | 15488 | 8 | — | 0190-sliders.js |
| viewOk | 15497 | 4 | — | 0190-sliders.js |
| draw | 15501 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15612 | 27 | — | 0190-sliders.js |
| shortValue | 15641 | 10 | — | 0190-sliders.js |
| zoom | 15651 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15682 | 134 | — | 0190-sliders.js |
| showPoint | 15816 | 22 | — | 0190-sliders.js |
| setItems | 15839 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15871 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15919 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15920 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15925 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15941 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15945 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15946 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15961 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15990 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16004 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16029 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16091 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16096 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16097 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16099 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16103 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16115 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16129 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16135 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16144 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16170 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16188 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16212 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16224 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16233 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16236 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16238 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16246 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16266 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16289 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16297 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16299 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16313 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16339 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16341 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16347 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16369 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16371 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16391 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16414 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16420 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16427 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16449 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16480 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16486 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16496 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16528 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16548 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16550 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16560 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16578 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16586 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16593 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16610 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16622 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16635 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16637 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16642 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16648 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16649 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16651 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16652 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16659 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16669 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16677 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16729 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16750 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16755 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16763 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16778 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16810 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16879 | 65 | — | 0230-area.js |
| syncAreaBox | 16945 | 8 | — | 0230-area.js |
| setAreaOpen | 16955 | 11 | — | 0230-area.js |
| revToggled | 16968 | 11 | — | 0230-area.js |
| revFailed | 16987 | 6 | — | 0230-area.js |
| revLit | 16993 | 1 | — | 0230-area.js |
| revTo3d | 16994 | 25 | — | 0230-area.js |
| revHint | 17021 | 13 | — | 0230-area.js |
| revReady | 17036 | 7 | — | 0230-area.js |
| buildShapes | 17047 | 27 | — | 0230-area.js |
| buildShapes2d | 17074 | 1 | — | 0230-area.js |
| drawShape2d | 17077 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17089 | 23 | — | 0230-area.js |
| areaG | 17112 | 1 | — | 0230-area.js |
| areaTyped | 17116 | 1 | — | 0230-area.js |
| areaPairChanged | 17117 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17189 | 16 | — | 0230-area.js |
| findCrossings | 17209 | 44 | — | 0230-area.js |
| crossingsOver | 17256 | 12 | — | 0230-area.js |
| short | 17269 | 1 | — | 0230-area.js |
| splitRoots | 17271 | 8 | — | 0230-area.js |
| computeArea | 17282 | 12 | — | 0230-area.js |
| areaNotDrawn | 17295 | 10 | — | 0230-area.js |
| areaKey | 17306 | 4 | — | 0230-area.js |
| showAreaMode | 17310 | 7 | — | 0230-area.js |
| setAreaMode | 17317 | 11 | — | 0230-area.js |
| revealArea | 17329 | 9 | — | 0230-area.js |
| computeAreaOnly | 17339 | 95 | — | 0230-area.js |
| seriesY | 17436 | 11 | — | 0230-area.js |
| drawArea | 17447 | 88 | — | 0230-area.js |
| fmtK | 17536 | 5 | — | 0230-area.js |
| revState | 17542 | 4 | — | 0230-area.js |
| revUndoable | 17546 | 12 | — | 0230-area.js |
| revRestore | 17558 | 7 | — | 0230-area.js |
| revOpen | 17566 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17585 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17586 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17588 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17593 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17605 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17608 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17621 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17636 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17685 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17692 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17699 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17710 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17733 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17754 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17768 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17778 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17782 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17837 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17839 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17985 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18012 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18103 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18249 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18281 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18294 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18310 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18311 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18313 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18325 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18338 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18345 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18349 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18360 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18566 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18583 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18749 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18767 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18770 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18794 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18814 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18821 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18846 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18859 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18925 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19038 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19073 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19086 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19116 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19138 | 1 | — | 0260-volume.js |
| shapeTo3d | 19140 | 7 | — | 0260-volume.js |
| buildVolume3d | 19147 | 146 | — | 0260-volume.js |
| volumeAuto | 19295 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19307 | 7 | — | 0260-volume.js |
| drawSphere | 19316 | 26 | — | 0260-volume.js |
| clearVolume | 19343 | 8 | — | 0260-volume.js |
| setVolumeShade | 19353 | 15 | — | 0260-volume.js |
| solidNow | 19376 | 7 | — | 0260-volume.js |
| showSolidValues | 19383 | 17 | — | 0260-volume.js |
| solidRefresh | 19401 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19406 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19413 | 30 | — | 0260-volume.js |
| volumeSetup | 19444 | 10 | — | 0260-volume.js |
| realRegion | 19464 | 10 | — | 0260-volume.js |
| findRealRegion | 19474 | 58 | — | 0260-volume.js |
| signChanges | 19533 | 9 | — | 0260-volume.js |
| polar | 19542 | 1 | — | 0260-volume.js |
| regionExpr | 19545 | 6 | — | 0260-volume.js |
| regionNumeric | 19553 | 10 | — | 0260-volume.js |
| regionDigits | 19564 | 1 | — | 0260-volume.js |
| regionExact | 19570 | 1 | — | 0260-volume.js |
| regionIntegral | 19573 | 8 | — | 0260-volume.js |
| aboutValue | 19582 | 1 | — | 0260-volume.js |
| computeVolume | 19585 | 32 | — | 0260-volume.js |
| encOffer | 19620 | 9 | — | 0260-volume.js |
| computeSurface | 19631 | 71 | — | 0260-volume.js |
| encD | 19725 | 1 | — | 0260-volume.js |
| encGrid | 19727 | 5 | — | 0260-volume.js |
| encParts | 19733 | 22 | — | 0260-volume.js |
| encEdge | 19757 | 14 | — | 0260-volume.js |
| nearSimples | 19772 | 12 | — | 0260-volume.js |
| nearSimple | 19784 | 1 | — | 0260-volume.js |
| shiftSq | 19786 | 1 | — | 0260-volume.js |
| encValues | 19788 | 1 | — | 0260-volume.js |
| encRound | 19790 | 39 | — | 0260-volume.js |
| encRect | 19831 | 33 | — | 0260-volume.js |
| encSum | 19866 | 28 | — | 0260-volume.js |
| encNumeric | 19896 | 6 | — | 0260-volume.js |
| encText | 19903 | 12 | — | 0260-volume.js |
| encExpr | 19917 | 13 | — | 0260-volume.js |
| encIntegral | 19932 | 20 | — | 0260-volume.js |
| encRegion | 19955 | 34 | — | 0260-volume.js |
| computeEnclosed | 19990 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20080 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20081 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20094 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20106 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20127 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20129 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20229 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20302 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20319 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20319 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20321 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20329 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20344 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20352 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20358 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20393 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20403 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20415 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20499 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20505 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20514 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20593 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20595 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20604 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20629 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20660 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20726 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20746 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20759 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20770 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20771 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20777 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20835 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20836 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20836 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20837 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20838 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20839 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20840 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20877 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20891 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20892 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20898 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20922 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20931 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20966 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20973 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20976 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20983 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21001 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21008 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21036 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21042 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21043 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21233 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21246 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21296 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21304 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21320 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21354 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21372 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21373 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21380 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21386 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21398 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21403 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21418 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21437 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21458 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21508 | 10 | — | 0290-3d-plot-1.js |
| labText | 21519 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21522 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21523 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21534 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21549 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21554 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21573 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21588 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21617 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21619 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21621 | 1 | — | 0290-3d-plot-1.js |
| digits | 21623 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21633 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21637 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21644 | 29 | — | 0290-3d-plot-1.js |
| digText | 21674 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21683 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21685 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21687 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21691 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21703 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21783 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21792 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21808 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21815 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21988 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22015 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22044 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22065 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22077 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22090 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22103 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22161 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22164 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22193 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22271 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22302 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22343 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22388 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22395 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22401 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22410 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22415 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22421 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22422 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22423 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22427 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22428 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22429 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22437 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22489 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22513 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22570 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22600 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22633 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22657 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22664 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22723 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22730 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22941 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22960 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23003 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23006 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23007 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23009 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23013 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23019 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23134 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23183 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23203 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23338 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23351 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23408 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23529 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23694 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23737 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23938 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23959 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23961 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23972 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23991 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24022 | 1 | — | 0310-3d-plot-3.js |
| pp | 24024 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24027 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24034 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24044 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24051 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24089 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24129 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24137 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24144 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24174 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24176 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24183 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24200 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24214 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24289 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24404 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24474 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24503 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24556 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24581 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24640 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24652 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24904 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24908 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25695 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25708 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25729 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25760 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25980 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25981 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25983 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25992 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25993 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25995 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25998 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25999 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26005 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26016 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26017 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26030 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26063 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26077 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26097 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26120 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26144 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26164 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26181 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26186 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26192 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26206 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26207 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26224 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26250 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26264 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26288 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26301 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26328 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26872 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26878 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26882 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26883 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26884 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26890 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26909 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26967 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26971 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26977 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26985 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26998 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27203 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27260 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27263 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27266 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27267 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27268 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27294 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27301 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27313 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27322 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27342 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27365 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27371 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27375 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27394 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27432 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27476 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27510 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27512 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27513 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27519 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27521 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27533 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27546 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27558 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27569 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27588 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27601 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27623 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27630 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27642 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27647 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27692 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27720 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27735 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27783 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28031 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28056 | 14 | — | 0380-user-definitions.js |
| noteNames | 28071 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28090 | 8 | — | 0380-user-definitions.js |
| noArgument | 28099 | 1 | — | 0380-user-definitions.js |
| savedForm | 28101 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28106 | 30 | — | 0380-user-definitions.js |
| renameDef | 28140 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28151 | 5 | — | 0380-user-definitions.js |
| defsNow | 28189 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28195 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28211 | 1 | — | 0380-user-definitions.js |
| openDefs | 28212 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28367 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28375 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28394 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28422 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28432 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28433 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28442 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28453 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28463 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28507 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28528 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28540 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28553 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28566 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28567 | 28 | — | 0400-history-search-selection.js |
| selKey | 28600 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28601 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28625 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28650 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28658 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28687 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28694 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28708 | 15 | — | 0400-history-search-selection.js |
| selMore | 28723 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28796 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28801 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28813 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28814 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28830 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28839 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28869 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28883 | 7 | — | 0410-memory-keys.js |
| showMemory | 28890 | 12 | — | 0410-memory-keys.js |
| memOp | 28908 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28928 | 1 | — | 0410-memory-keys.js |
| memRecall | 28937 | 3 | — | 0410-memory-keys.js |
| memAdd | 28942 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 29013 | 11 | — | 0420-what-is-new.js |
| NEWS_231 | 29024 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 29038 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29055 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29060 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29077 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29087 | 5 | — | 0420-what-is-new.js |
| CARDS | 29094 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29103 | 5 | — | 0420-what-is-new.js |
| closeNews | 29110 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29111 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29155 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29178 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29179 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29182 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29193 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29195 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29223 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29229 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29237 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29242 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29251 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29301 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29303 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29319 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29329 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29339 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29347 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29349 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29370 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29392 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29410 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29419 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29436 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29439 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29445 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29454 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29464 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29475 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29500 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29504 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29511 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29532 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29533 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29547 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29553 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29559 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29574 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29678 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29685 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29713 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29719 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29728 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29735 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29742 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29748 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29753 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29758 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29759 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29760 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29769 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29774 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29785 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29792 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29816 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29819 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29836 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29867 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29877 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29882 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29885 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29888 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29892 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29903 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29922 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30144 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30161 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30163 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30171 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30175 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30182 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30191 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30198 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30205 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30228 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30229 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30233 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30245 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30259 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30321 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30354 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30441 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30454 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30491 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30493 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30495 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30498 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30505 | 1 | — | 0440-everyday-calculations.js |
| grown | 30508 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30510 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30589 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30591 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30630 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30637 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30639 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30640 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30642 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30642 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30644 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30646 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30649 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30653 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30653 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30655 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30656 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30657 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30659 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30661 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30674 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30678 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30679 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30683 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30742 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30752 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30762 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30860 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30934 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30983 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31060 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31104 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31114 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31174 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31181 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31183 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31203 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31204 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31205 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31207 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31210 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31211 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31257 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31272 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31276 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31282 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31288 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31335 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31351 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31353 | 5 | — | 0460-statistics-1.js |
| statNum | 31359 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31374 | 5 | — | 0460-statistics-1.js |
| statVal | 31383 | 4 | — | 0460-statistics-1.js |
| statPlain | 31395 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31406 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31418 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31430 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31443 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31450 | 4 | — | 0460-statistics-1.js |
| statMedian | 31460 | 1 | — | 0460-statistics-1.js |
| statSum | 31464 | 5 | — | 0460-statistics-1.js |
| statOne | 31470 | 17 | — | 0460-statistics-1.js |
| allSame | 31490 | 1 | — | 0460-statistics-1.js |
| statLine | 31493 | 17 | — | 0460-statistics-1.js |
| statR2 | 31512 | 10 | — | 0460-statistics-1.js |
| statModels | 31523 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31640 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31654 | 1 | — | 0460-statistics-1.js |
| notePut | 31655 | 1 | — | 0460-statistics-1.js |
| noteSum | 31656 | 1 | — | 0460-statistics-1.js |
| cellPut | 31659 | 1 | — | 0460-statistics-1.js |
| cellSum | 31660 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31661 | 21 | — | 0460-statistics-1.js |
| slipKey | 31710 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31712 | 155 | — | 0460-statistics-1.js |
| importDecode | 31884 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31902 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31923 | 7 | — | 0460-statistics-1.js |
| importParse | 31931 | 33 | — | 0460-statistics-1.js |
| importFailText | 31964 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31978 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31993 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32069 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32093 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32099 | 2 | — | 0460-statistics-1.js |
| noteWord | 32103 | 1 | — | 0460-statistics-1.js |
| noteUses | 32105 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32119 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32809 | 9 | — | 0470-statistics-2.js |
| DISTS | 32819 | 7 | — | 0470-statistics-2.js |
| distCheck | 32828 | 7 | — | 0470-statistics-2.js |
| distPdf | 32836 | 14 | — | 0470-statistics-2.js |
| distMoments | 32871 | 7 | — | 0470-statistics-2.js |
| distRange | 32878 | 8 | — | 0470-statistics-2.js |
| distExpr | 32892 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32907 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32927 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32970 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32998 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33014 | 8 | — | 0470-statistics-2.js |
| tickNum | 33022 | 1 | — | 0470-statistics-2.js |
| binStep | 33026 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33037 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33039 | 1 | — | 0470-statistics-2.js |
| statsNow | 33045 | 1 | — | 0470-statistics-2.js |
| statsWith | 33052 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33064 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33087 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33101 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33855 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33861 | 5 | — | 0470-statistics-2.js |
| unitKind | 33879 | 1 | — | 0470-statistics-2.js |
| convUnits | 33882 | 1 | — | 0470-statistics-2.js |
| unitShort | 33884 | 1 | — | 0470-statistics-2.js |
| unitName | 33886 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33888 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33889 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33891 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33893 | 4 | — | 0470-statistics-2.js |
| plainText | 33903 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33905 | 6 | — | 0470-statistics-2.js |
| currencySign | 33912 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33919 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33925 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33927 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33930 | 1 | — | 0470-statistics-2.js |
| unitParts | 33932 | 13 | — | 0470-statistics-2.js |
| unitWords | 33946 | 1 | — | 0470-statistics-2.js |
| unitFind | 33948 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33970 | 33 | — | 0470-statistics-2.js |
| openConverter | 34005 | 5 | — | 0470-statistics-2.js |
| convertPane | 34017 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34024 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34486 | 6 | — | 0480-tools-1.js |
| toolTexts | 34497 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34510 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34519 | 4 | — | 0480-tools-1.js |
| toolMoment | 34528 | 1 | — | 0480-tools-1.js |
| toolCopy | 34529 | 1 | — | 0480-tools-1.js |
| toolKeep | 34530 | 1 | — | 0480-tools-1.js |
| toolMemo | 34532 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34533 | 1 | — | 0480-tools-1.js |
| itApi | 34534 | 8 | — | 0480-tools-1.js |
| loadCAD | 34543 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34549 | 4 | — | 0480-tools-1.js |
| cadApi | 34553 | 12 | — | 0480-tools-1.js |
| openCAD | 34565 | 4 | — | 0480-tools-1.js |
| pickCad | 34571 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34596 | 8 | — | 0480-tools-1.js |
| cadArrived | 34604 | 26 | — | 0480-tools-1.js |
| loadAR | 34631 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34634 | 4 | — | 0480-tools-1.js |
| arApi | 34640 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34647 | 3 | — | 0480-tools-1.js |
| loadTech | 34653 | 4 | — | 0480-tools-1.js |
| jsonOf | 34657 | 1 | — | 0480-tools-1.js |
| techApi | 34658 | 23 | — | 0480-tools-1.js |
| openTech | 34681 | 3 | — | 0480-tools-1.js |
| openToolLine | 34685 | 1 | — | 0480-tools-1.js |
| itKindOf | 34690 | 17 | — | 0480-tools-1.js |
| itWork | 34707 | 4 | — | 0480-tools-1.js |
| itPreview | 34712 | 8 | — | 0480-tools-1.js |
| itCommit | 34721 | 13 | — | 0480-tools-1.js |
| updateItBand | 34737 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34753 | 3 | — | 0480-tools-1.js |
| useTool | 34756 | 11 | — | 0480-tools-1.js |
| toolRow | 34767 | 5 | — | 0480-tools-1.js |
| openTools | 34773 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34841 | 2 | — | 0480-tools-1.js |
| PV | 34844 | 23 | — | 0480-tools-1.js |
| PHYS | 34869 | 146 | — | 0480-tools-1.js |
| typedSig | 35017 | 8 | — | 0480-tools-1.js |
| sigRound | 35029 | 17 | — | 0480-tools-1.js |
| unitShow | 35047 | 1 | — | 0480-tools-1.js |
| supNum | 35048 | 1 | — | 0480-tools-1.js |
| unitDim | 35051 | 8 | — | 0480-tools-1.js |
| closedExpr | 35062 | 1 | — | 0480-tools-1.js |
| physValue | 35063 | 16 | — | 0480-tools-1.js |
| physParse | 35080 | 6 | — | 0480-tools-1.js |
| physAsk | 35099 | 1 | — | 0480-tools-1.js |
| physGate | 35101 | 21 | — | 0480-tools-1.js |
| physSolve | 35122 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35174 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35371 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35372 | 1 | — | 0480-tools-1.js |
| prRng | 35375 | 5 | — | 0480-tools-1.js |
| prGcd | 35380 | 1 | — | 0480-tools-1.js |
| prQ | 35381 | 1 | — | 0480-tools-1.js |
| prQtext | 35382 | 1 | — | 0480-tools-1.js |
| prPoly | 35385 | 9 | — | 0480-tools-1.js |
| prMake | 35395 | 75 | — | 0480-tools-1.js |
| prSteps | 35471 | 1 | — | 0480-tools-1.js |
| prAsk | 35472 | 6 | — | 0480-tools-1.js |
| prAnswer | 35479 | 8 | — | 0480-tools-1.js |
| prParts | 35488 | 7 | — | 0480-tools-1.js |
| prJudge | 35496 | 23 | — | 0480-tools-1.js |
| prHint | 35520 | 11 | — | 0480-tools-1.js |
| prRedo | 35531 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35532 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35533 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35537 | 2 | — | 0480-tools-1.js |
| prIsIT | 35539 | 1 | — | 0480-tools-1.js |
| prSub | 35540 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35541 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35542 | 76 | — | 0480-tools-1.js |
| prAskIT | 35618 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35644 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35656 | 18 | — | 0480-tools-1.js |
| prHintIT | 35675 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35703 | 32 | — | 0480-tools-1.js |
| itGoName | 35851 | 6 | — | 0490-tools-2.js |
| itGo | 35857 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35862 | 23 | — | 0490-tools-2.js |
| openITIndex | 35885 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35899 | 13 | — | 0490-tools-2.js |
| prPrint | 35912 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35922 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36032 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36116 | 1 | — | 0490-tools-2.js |
| cardOf | 36125 | 1 | — | 0490-tools-2.js |
| levelName | 36126 | 1 | — | 0490-tools-2.js |
| openLearn | 36127 | 31 | — | 0490-tools-2.js |
| cardGraph | 36159 | 37 | — | 0490-tools-2.js |
| cardExample | 36200 | 18 | — | 0490-tools-2.js |
| cardSection | 36218 | 1 | — | 0490-tools-2.js |
| symLearned | 36235 | 1 | — | 0490-tools-2.js |
| symDictInto | 36236 | 25 | — | 0490-tools-2.js |
| symExample | 36265 | 7 | — | 0490-tools-2.js |
| symSlider | 36273 | 28 | — | 0490-tools-2.js |
| openSymCard | 36302 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36329 | 33 | — | 0490-tools-2.js |
| openCard | 36363 | 34 | — | 0490-tools-2.js |
| autoArgs | 36398 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36399 | 27 | — | 0490-tools-2.js |
| keyWhere | 36430 | 8 | — | 0490-tools-2.js |
| howShown | 36438 | 1 | — | 0490-tools-2.js |
| howGo | 36439 | 1 | — | 0490-tools-2.js |
| howRow | 36440 | 9 | — | 0490-tools-2.js |
| cardForLine | 36450 | 24 | — | 0490-tools-2.js |
| cardKeys | 36475 | 1 | — | 0490-tools-2.js |
| cardHow | 36480 | 7 | — | 0490-tools-2.js |
| lsE | 36488 | 1 | — | 0490-tools-2.js |
| lsS | 36489 | 1 | — | 0490-tools-2.js |
| ownText | 36491 | 1 | — | 0490-tools-2.js |
| lessonFill | 36502 | 10 | — | 0490-tools-2.js |
| prHow | 36514 | 1 | — | 0490-tools-2.js |
| unitSheet | 36517 | 10 | — | 0490-tools-2.js |
| newestLine | 36530 | 1 | — | 0490-tools-2.js |
| openToolId | 36531 | 1 | — | 0490-tools-2.js |
| open3dTry | 36539 | 7 | — | 0490-tools-2.js |
| needLine | 36546 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36547 | 36 | — | 0490-tools-2.js |
| openAppCard | 36583 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36602 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36607 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36615 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36627 | 8 | — | 0500-lists.js |
| openLists | 36635 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36659 | 2 | — | 0510-result-actions.js |
| copyActs | 36661 | 1 | — | 0510-result-actions.js |
| valueSheet | 36662 | 6 | — | 0510-result-actions.js |
| resultSheet | 36676 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36689 | 7 | — | 0510-result-actions.js |
| keepResult | 36704 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36714 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36890 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37098 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37140 | 1 | — | 0520-settings.js |
| updateChips | 37141 | 12 | — | 0520-settings.js |
| fitBar | 37161 | 6 | — | 0520-settings.js |
| fitEntry | 37186 | 28 | — | 0520-settings.js |
| fieldInSight | 37216 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37226 | 10 | — | 0520-settings.js |
| precisionOther | 37237 | 6 | — | 0520-settings.js |
| cycle | 37243 | 7 | — | 0520-settings.js |
| quickNow | 37254 | 1 | — | 0520-settings.js |
| quickSheet | 37255 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37277 | 6 | — | 0520-settings.js |
| saveSettings | 37288 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37306 | 5 | — | 0530-about.js |
| shareApp | 37312 | 6 | — | 0530-about.js |
| sendFeedback | 37320 | 9 | — | 0530-about.js |
| openAbout | 37329 | 53 | — | 0530-about.js |
| loadLicenses | 37383 | 10 | — | 0530-about.js |
| openLicenses | 37393 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37422 | 1 | — | 0540-pro.js |
| proPrompt | 37428 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37465 | 5 | — | 0540-pro.js |
| openTerms | 37473 | 1 | — | 0540-pro.js |
| cautionLine | 37479 | 4 | — | 0540-pro.js |
| joinSentences | 37484 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37489 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37501 | 1 | — | 0540-pro.js |
| PRO_LINE | 37503 | 24 | — | 0540-pro.js |
| PRO_INFO | 37528 | 32 | — | 0540-pro.js |
| proFeatures | 37564 | 7 | — | 0540-pro.js |
| proIco | 37594 | 6 | — | 0540-pro.js |
| freeFeatures | 37601 | 6 | — | 0540-pro.js |
| openPro | 37607 | 7 | — | 0540-pro.js |
| proStrip | 37618 | 18 | — | 0540-pro.js |
| fillPro | 37636 | 78 | — | 0540-pro.js |
| buyPro | 37714 | 4 | — | 0540-pro.js |
| restorePro | 37718 | 5 | — | 0540-pro.js |
| proChanged | 37724 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37740 | 30 | — | 0550-export.js |
| plainNumber | 37775 | 4 | — | 0550-export.js |
| clearHistImport | 37787 | 4 | histImport | 0550-export.js |
| importHistory | 37791 | 6 | histImport | 0550-export.js |
| csvContext | 37812 | 6 | — | 0550-export.js |
| readContext | 37818 | 13 | — | 0550-export.js |
| mapSnapshot | 37831 | 1 | — | 0550-export.js |
| fitFormOk | 37836 | 1 | — | 0550-export.js |
| histArith | 37837 | 1 | — | 0550-export.js |
| histValueOk | 37838 | 1 | — | 0550-export.js |
| saysExact | 37841 | 1 | — | 0550-export.js |
| keptValueOk | 37842 | 1 | — | 0550-export.js |
| histDec | 37850 | 1 | — | 0550-export.js |
| histKindCell | 37858 | 1 | — | 0550-export.js |
| histValueCell | 37866 | 1 | — | 0550-export.js |
| histSolFits | 37869 | 9 | — | 0550-export.js |
| histValueFits | 37881 | 21 | — | 0550-export.js |
| histToolFromFile | 37906 | 15 | — | 0550-export.js |
| exprForm | 37925 | 1 | — | 0550-export.js |
| histKeyExpr | 37926 | 1 | — | 0550-export.js |
| histFromComma | 37928 | 7 | — | 0550-export.js |
| histFromFile | 37939 | 6 | — | 0550-export.js |
| histExprFromFile | 37948 | 4 | — | 0550-export.js |
| histMinute | 37954 | 1 | — | 0550-export.js |
| histFileSame | 37967 | 23 | — | 0550-export.js |
| histAnswerKey | 37993 | 6 | — | 0550-export.js |
| histSameLine | 38002 | 2 | — | 0550-export.js |
| renumberRead | 38008 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38023 | 6 | — | 0550-export.js |
| parseHistoryFile | 38030 | 98 | — | 0550-export.js |
| histCsvKey | 38153 | 1 | — | 0550-export.js |
| readHistoryFile | 38162 | 85 | histPinned | 0550-export.js |
| historyFileText | 38251 | 1 | — | 0550-export.js |
| exportHistory | 38254 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38278 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38283 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38291 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38301 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38307 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38316 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38334 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38364 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38387 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38399 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38410 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38448 | 7 | — | 0570-back-pause.js |
| resetKeys | 38459 | 5 | — | 0570-back-pause.js |
| resetSheet | 38464 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38489 | 12 | — | 0570-back-pause.js |
| undoReady | 38503 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38507 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38509 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38512 | 7 | — | 0570-back-pause.js |
| resetAll | 38519 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38549 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38558 | 23 | — | 0570-back-pause.js |
| defsOf | 38581 | 1 | — | 0570-back-pause.js |
| namesGone | 38583 | 10 | — | 0570-back-pause.js |
| putBackLater | 38596 | 7 | — | 0570-back-pause.js |
| lostSheet | 38605 | 10 | — | 0570-back-pause.js |
| resetUndo | 38615 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38676 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38685 | 4 | — | 0570-back-pause.js |
| plainObj | 38689 | 1 | — | 0570-back-pause.js |
| keptInner | 38691 | 1 | — | 0570-back-pause.js |
| nameOk | 38693 | 1 | — | 0570-back-pause.js |
| textOk | 38694 | 1 | — | 0570-back-pause.js |
| defVarOk | 38695 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38696 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38699 | 2 | — | 0570-back-pause.js |
| backupValue | 38702 | 57 | — | 0570-back-pause.js |
| backupCheck | 38762 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38811 | 4 | — | 0570-back-pause.js |
| utf8Size | 38836 | 10 | — | 0570-back-pause.js |
| megabytes | 38846 | 1 | — | 0570-back-pause.js |
| groupedInt | 38847 | 1 | — | 0570-back-pause.js |
| backupOver | 38849 | 35 | — | 0570-back-pause.js |
| backupData | 38885 | 24 | — | 0570-back-pause.js |
| backupExport | 38909 | 31 | — | 0570-back-pause.js |
| backupSaved | 38941 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38955 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38973 | 13 | — | 0570-back-pause.js |
| backupArrived | 38987 | 7 | — | 0570-back-pause.js |
| backupSheet | 38995 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39025 | 1 | — | 0570-back-pause.js |
| defineEach | 39027 | 13 | — | 0570-back-pause.js |
| backupApply | 39040 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39091 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39092 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39125 | 3 | — | 0580-boot.js |
| activeSkin | 39128 | 1 | — | 0580-boot.js |
| skinFace | 39130 | 6 | — | 0580-boot.js |
| openSettingAt | 39137 | 8 | — | 0580-boot.js |
| openThemes | 39146 | 5 | — | 0580-boot.js |
| closeSkinTip | 39156 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39157 | 21 | skinTip | 0580-boot.js |
| tellBars | 39181 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39191 | 7 | — | 0580-boot.js |
| addKeyHint | 39199 | 4 | — | 0580-boot.js |
| syncKeyHints | 39203 | 6 | — | 0580-boot.js |
| fitKeyHints | 39211 | 13 | — | 0580-boot.js |
| applyTheme | 39225 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39256 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39281 | 19 | — | 0580-boot.js |
| chooseLanguage | 39303 | 5 | — | 0580-boot.js |
| langAutoLabel | 39309 | 5 | — | 0580-boot.js |
| langAutoNote | 39314 | 1 | — | 0580-boot.js |
| setLanguage | 39315 | 25 | — | 0580-boot.js |
| laterScript | 39368 | 23 | — | 0580-boot.js |
| holdTaps | 39393 | 18 | — | 0580-boot.js |
| readKatex | 39412 | 19 | — | 0580-boot.js |
| afterStart | 39432 | 1 | — | 0580-boot.js |
| boot | 39433 | 33 | — | 0580-boot.js |
| startEngine | 39468 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39470 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39515 | 7 | — | 0580-boot.js |
