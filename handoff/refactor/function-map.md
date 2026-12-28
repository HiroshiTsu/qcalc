# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,544、ページの関数の一番上の関数 1,815、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24904 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33097 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32115 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26324 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5869 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34020 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24648 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27779 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29918 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14974 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36886 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18356 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26994 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23733 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9852 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21039 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35170 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22726 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21811 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18579 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12376 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23525 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31708 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28208 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19143 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34865 | 146 | tools | 0480-tools-1.js |
| revShells | 17835 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18099 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5165 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15678 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12546 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1930 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2925 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1751 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11594 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1937 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2430 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28389 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8964 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2892 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28502 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31987 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1934 | 60 | 2 | keepLine, releaseKept |
| histSel | 1911 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1939 | 8 | 2 | liveCell, liveCellOff |
| page | 2221 | 8 | 2 | setPage, settingsChanged |
| sugData | 13714 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1913 | 5 | 2 | memAdd, memOp |
| backupTip | 39086 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1911 | 4 | 2 | closeNews, showNews |
| fromBand | 1940 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5791 | 4 | 2 | commit, commitWork |
| stopping | 5791 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39151 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1911 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1939 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2010 | 2 | 2 | autoFold, foldKeys |
| refitT | 902 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 988 | 1 | 2 | openSettings, saveSettings |
| livePending | 1938 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3696 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5791 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13035 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13714 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37780 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38394 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29334 | 4 | 1 | digitsMark |
| histReveal | 1943 | 3 | 1 | revealHistLine |
| pinch | 2070 | 3 | 1 | bindPinch |
| engineName | 37292 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1938 | 2 | 1 | showPreview |
| progEl | 2602 | 2 | 1 | progBand |
| rpnEl | 2802 | 2 | 1 | rpnPaint |
| previewTimer | 3696 | 2 | 1 | exprChanged |
| busyTimer | 5791 | 2 | 1 | commitWork |
| flashTimer | 6162 | 2 | 1 | flashRecorded |
| iRad | 16089 | 2 | 1 | computeCurveSolid |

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
| convertWith | 9549 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9562 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9567 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9580 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9582 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9595 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9598 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9619 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9625 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9626 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9633 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9663 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9664 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9668 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9686 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9804 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9852 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10043 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10105 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10140 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10161 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11275 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11289 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11292 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11298 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11299 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11316 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11320 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11321 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11333 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11343 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11405 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11445 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11578 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11620 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11627 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11628 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11640 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11641 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11642 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11643 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11649 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11675 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11689 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11696 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11712 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11781 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11823 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11832 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11841 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11850 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11860 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11876 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11884 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11890 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11906 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11911 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11923 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11924 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11926 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11929 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11935 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11948 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11949 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11951 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11958 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11979 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11990 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12001 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12022 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12032 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12042 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12049 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12057 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12058 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12107 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12111 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12121 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12170 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12188 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12189 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12190 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12191 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12194 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12199 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12206 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12209 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12222 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12224 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12235 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12243 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12271 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12273 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12287 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12303 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12337 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12351 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12358 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12359 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12371 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12376 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12538 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12548 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12566 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12575 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12596 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12602 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12623 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12629 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12639 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12654 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12686 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12691 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12730 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12760 | 4 | — | 0150-a-line-of-the.js |
| layers | 12764 | 17 | — | 0150-a-line-of-the.js |
| panel | 12783 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12828 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12903 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12911 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12928 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12979 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13009 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13036 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13041 | 14 | — | 0160-examples.js |
| runStarter | 13055 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13065 | 1 | — | 0160-examples.js |
| useExample | 13207 | 4 | — | 0160-examples.js |
| openExamples | 13211 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13247 | 8 | — | 0170-catalogs.js |
| readCatalog | 13262 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13328 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13336 | 7 | — | 0170-catalogs.js |
| catName | 13384 | 1 | — | 0170-catalogs.js |
| openCatalog | 13554 | 67 | — | 0170-catalogs.js |
| localName | 13626 | 8 | — | 0170-catalogs.js |
| catalogRow | 13634 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13674 | 6 | — | 0170-catalogs.js |
| argSep | 13682 | 1 | — | 0170-catalogs.js |
| syntaxText | 13683 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13694 | 4 | — | 0170-catalogs.js |
| useItem | 13698 | 5 | — | 0170-catalogs.js |
| unitText | 13741 | 5 | — | 0170-catalogs.js |
| loadSugData | 13746 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13753 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13781 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13797 | 15 | — | 0170-catalogs.js |
| unitsIn | 13814 | 14 | — | 0170-catalogs.js |
| unitNote | 13828 | 1 | — | 0170-catalogs.js |
| conversionChips | 13868 | 13 | — | 0170-catalogs.js |
| nameChips | 13883 | 40 | — | 0170-catalogs.js |
| unitCategory | 13924 | 4 | — | 0170-catalogs.js |
| showSuggest | 13928 | 11 | — | 0170-catalogs.js |
| applySuggest | 13940 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13967 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14009 | 62 | — | 0170-catalogs.js |
| argContext | 14077 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14095 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14132 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14164 | 1 | — | 0180-plot.js |
| topParts | 14166 | 12 | — | 0180-plot.js |
| topEquals | 14179 | 9 | — | 0180-plot.js |
| polarText | 14189 | 1 | — | 0180-plot.js |
| lineItems | 14191 | 28 | — | 0180-plot.js |
| equal2dKey | 14223 | 1 | — | 0180-plot.js |
| equal2dFor | 14224 | 9 | — | 0180-plot.js |
| plotItems | 14233 | 7 | — | 0180-plot.js |
| itemDefines | 14243 | 1 | — | 0180-plot.js |
| boxKind | 14258 | 1 | — | 0180-plot.js |
| tRange | 14260 | 1 | — | 0180-plot.js |
| sampleCurve | 14262 | 28 | — | 0180-plot.js |
| marchCells | 14292 | 48 | — | 0180-plot.js |
| gridAxis | 14340 | 1 | — | 0180-plot.js |
| computeImplicit | 14342 | 50 | — | 0180-plot.js |
| implicitWindow | 14393 | 8 | — | 0180-plot.js |
| shownExpr | 14404 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14416 | 1 | — | 0190-sliders.js |
| fkLetters | 14419 | 4 | — | 0190-sliders.js |
| sliderLetters | 14423 | 10 | — | 0190-sliders.js |
| withSliders | 14434 | 4 | — | 0190-sliders.js |
| sliderOf | 14441 | 9 | — | 0190-sliders.js |
| sliderSet | 14450 | 5 | — | 0190-sliders.js |
| sliderValues | 14455 | 5 | — | 0190-sliders.js |
| sliderShown | 14460 | 1 | — | 0190-sliders.js |
| sliderBox | 14463 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14591 | 22 | — | 0190-sliders.js |
| sliderGif | 14615 | 39 | — | 0190-sliders.js |
| frameWithBand | 14655 | 12 | — | 0190-sliders.js |
| closedCurve | 14669 | 6 | — | 0190-sliders.js |
| selfCrossings | 14681 | 35 | — | 0190-sliders.js |
| crossesItself | 14716 | 40 | — | 0190-sliders.js |
| polarCover | 14765 | 42 | — | 0190-sliders.js |
| overlapShare | 14807 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14847 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14878 | 1 | — | 0190-sliders.js |
| curveValue | 14879 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14900 | 23 | — | 0190-sliders.js |
| computeCurves | 14923 | 12 | — | 0190-sliders.js |
| curvesBox | 14936 | 8 | — | 0190-sliders.js |
| drawCurves | 14944 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14964 | 10 | — | 0190-sliders.js |
| openPlot | 14974 | 213 | — | 0190-sliders.js |
| openPlotWith | 15195 | 30 | — | 0190-sliders.js |
| askEngine | 15230 | 4 | — | 0190-sliders.js |
| askNumber | 15239 | 4 | — | 0190-sliders.js |
| askText | 15245 | 1 | — | 0190-sliders.js |
| withoutC | 15249 | 8 | — | 0190-sliders.js |
| applyPending | 15258 | 45 | — | 0190-sliders.js |
| compute | 15303 | 98 | — | 0190-sliders.js |
| autoView | 15401 | 50 | — | 0190-sliders.js |
| ctlRoom | 15452 | 4 | — | 0190-sliders.js |
| withoutRoom | 15457 | 5 | — | 0190-sliders.js |
| gifRoom | 15463 | 5 | — | 0190-sliders.js |
| niceStep | 15468 | 6 | — | 0190-sliders.js |
| fmt | 15475 | 7 | — | 0190-sliders.js |
| gridValues | 15484 | 8 | — | 0190-sliders.js |
| viewOk | 15493 | 4 | — | 0190-sliders.js |
| draw | 15497 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15608 | 27 | — | 0190-sliders.js |
| shortValue | 15637 | 10 | — | 0190-sliders.js |
| zoom | 15647 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15678 | 134 | — | 0190-sliders.js |
| showPoint | 15812 | 22 | — | 0190-sliders.js |
| setItems | 15835 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15867 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15915 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15916 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15921 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15937 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15941 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15942 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15957 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15986 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16000 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16025 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16087 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16092 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16093 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16095 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16099 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16111 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16125 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16131 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16140 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16166 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16184 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16208 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16220 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16229 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16232 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16234 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16242 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16262 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16285 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16293 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16295 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16309 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16335 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16337 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16343 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16365 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16367 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16387 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16410 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16416 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16423 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16445 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16476 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16482 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16492 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16524 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16544 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16546 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16556 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16574 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16582 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16589 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16606 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16618 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16631 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16633 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16638 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16644 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16645 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16647 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16648 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16655 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16665 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16673 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16725 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16746 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16751 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16759 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16774 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16806 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16875 | 65 | — | 0230-area.js |
| syncAreaBox | 16941 | 8 | — | 0230-area.js |
| setAreaOpen | 16951 | 11 | — | 0230-area.js |
| revToggled | 16964 | 11 | — | 0230-area.js |
| revFailed | 16983 | 6 | — | 0230-area.js |
| revLit | 16989 | 1 | — | 0230-area.js |
| revTo3d | 16990 | 25 | — | 0230-area.js |
| revHint | 17017 | 13 | — | 0230-area.js |
| revReady | 17032 | 7 | — | 0230-area.js |
| buildShapes | 17043 | 27 | — | 0230-area.js |
| buildShapes2d | 17070 | 1 | — | 0230-area.js |
| drawShape2d | 17073 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17085 | 23 | — | 0230-area.js |
| areaG | 17108 | 1 | — | 0230-area.js |
| areaTyped | 17112 | 1 | — | 0230-area.js |
| areaPairChanged | 17113 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17185 | 16 | — | 0230-area.js |
| findCrossings | 17205 | 44 | — | 0230-area.js |
| crossingsOver | 17252 | 12 | — | 0230-area.js |
| short | 17265 | 1 | — | 0230-area.js |
| splitRoots | 17267 | 8 | — | 0230-area.js |
| computeArea | 17278 | 12 | — | 0230-area.js |
| areaNotDrawn | 17291 | 10 | — | 0230-area.js |
| areaKey | 17302 | 4 | — | 0230-area.js |
| showAreaMode | 17306 | 7 | — | 0230-area.js |
| setAreaMode | 17313 | 11 | — | 0230-area.js |
| revealArea | 17325 | 9 | — | 0230-area.js |
| computeAreaOnly | 17335 | 95 | — | 0230-area.js |
| seriesY | 17432 | 11 | — | 0230-area.js |
| drawArea | 17443 | 88 | — | 0230-area.js |
| fmtK | 17532 | 5 | — | 0230-area.js |
| revState | 17538 | 4 | — | 0230-area.js |
| revUndoable | 17542 | 12 | — | 0230-area.js |
| revRestore | 17554 | 7 | — | 0230-area.js |
| revOpen | 17562 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17581 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17582 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17584 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17589 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17601 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17604 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17617 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17632 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17681 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17688 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17695 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17706 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17729 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17750 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17764 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17774 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17778 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17833 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17835 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17981 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18008 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18099 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18245 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18277 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18290 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18306 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18307 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18309 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18321 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18334 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18341 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18345 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18356 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18562 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18579 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18745 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18763 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18766 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18790 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18810 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18817 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18842 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18855 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18921 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19034 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19069 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19082 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19112 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19134 | 1 | — | 0260-volume.js |
| shapeTo3d | 19136 | 7 | — | 0260-volume.js |
| buildVolume3d | 19143 | 146 | — | 0260-volume.js |
| volumeAuto | 19291 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19303 | 7 | — | 0260-volume.js |
| drawSphere | 19312 | 26 | — | 0260-volume.js |
| clearVolume | 19339 | 8 | — | 0260-volume.js |
| setVolumeShade | 19349 | 15 | — | 0260-volume.js |
| solidNow | 19372 | 7 | — | 0260-volume.js |
| showSolidValues | 19379 | 17 | — | 0260-volume.js |
| solidRefresh | 19397 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19402 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19409 | 30 | — | 0260-volume.js |
| volumeSetup | 19440 | 10 | — | 0260-volume.js |
| realRegion | 19460 | 10 | — | 0260-volume.js |
| findRealRegion | 19470 | 58 | — | 0260-volume.js |
| signChanges | 19529 | 9 | — | 0260-volume.js |
| polar | 19538 | 1 | — | 0260-volume.js |
| regionExpr | 19541 | 6 | — | 0260-volume.js |
| regionNumeric | 19549 | 10 | — | 0260-volume.js |
| regionDigits | 19560 | 1 | — | 0260-volume.js |
| regionExact | 19566 | 1 | — | 0260-volume.js |
| regionIntegral | 19569 | 8 | — | 0260-volume.js |
| aboutValue | 19578 | 1 | — | 0260-volume.js |
| computeVolume | 19581 | 32 | — | 0260-volume.js |
| encOffer | 19616 | 9 | — | 0260-volume.js |
| computeSurface | 19627 | 71 | — | 0260-volume.js |
| encD | 19721 | 1 | — | 0260-volume.js |
| encGrid | 19723 | 5 | — | 0260-volume.js |
| encParts | 19729 | 22 | — | 0260-volume.js |
| encEdge | 19753 | 14 | — | 0260-volume.js |
| nearSimples | 19768 | 12 | — | 0260-volume.js |
| nearSimple | 19780 | 1 | — | 0260-volume.js |
| shiftSq | 19782 | 1 | — | 0260-volume.js |
| encValues | 19784 | 1 | — | 0260-volume.js |
| encRound | 19786 | 39 | — | 0260-volume.js |
| encRect | 19827 | 33 | — | 0260-volume.js |
| encSum | 19862 | 28 | — | 0260-volume.js |
| encNumeric | 19892 | 6 | — | 0260-volume.js |
| encText | 19899 | 12 | — | 0260-volume.js |
| encExpr | 19913 | 13 | — | 0260-volume.js |
| encIntegral | 19928 | 20 | — | 0260-volume.js |
| encRegion | 19951 | 34 | — | 0260-volume.js |
| computeEnclosed | 19986 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20076 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20077 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20090 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20102 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20123 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20125 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20225 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20298 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20315 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20315 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20317 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20325 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20340 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20348 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20354 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20389 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20399 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20411 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20495 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20501 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20510 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20589 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20591 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20600 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20625 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20656 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20722 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20742 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20755 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20766 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20767 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20773 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20831 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20832 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20832 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20833 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20834 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20835 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20836 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20873 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20887 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20888 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20894 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20918 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20927 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20962 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20969 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20972 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20979 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20997 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21004 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21032 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21038 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21039 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21229 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21242 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21292 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21300 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21316 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21350 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21368 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21369 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21376 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21382 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21394 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21399 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21414 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21433 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21454 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21504 | 10 | — | 0290-3d-plot-1.js |
| labText | 21515 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21518 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21519 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21530 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21545 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21550 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21569 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21584 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21613 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21615 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21617 | 1 | — | 0290-3d-plot-1.js |
| digits | 21619 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21629 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21633 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21640 | 29 | — | 0290-3d-plot-1.js |
| digText | 21670 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21679 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21681 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21683 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21687 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21699 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21779 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21788 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21804 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21811 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21984 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22011 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22040 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22061 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22073 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22086 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22099 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22157 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22160 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22189 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22267 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22298 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22339 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22384 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22391 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22397 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22406 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22411 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22417 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22418 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22419 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22423 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22424 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22425 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22433 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22485 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22509 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22566 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22596 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22629 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22653 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22660 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22719 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22726 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22937 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22956 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22999 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23002 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23003 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23005 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23009 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23015 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23130 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23179 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23199 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23334 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23347 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23404 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23525 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23690 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23733 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23934 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23955 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23957 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23968 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23987 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24018 | 1 | — | 0310-3d-plot-3.js |
| pp | 24020 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24023 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24030 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24040 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24047 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24085 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24125 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24133 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24140 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24170 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24172 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24179 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24196 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24210 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24285 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24400 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24470 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24499 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24552 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24577 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24636 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24648 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24900 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24904 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25691 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25704 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25725 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25756 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25976 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25977 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25979 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25988 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25989 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25991 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25994 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25995 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26001 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26012 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26013 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26026 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26059 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26073 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26093 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26116 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26140 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26160 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26177 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26182 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26188 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26202 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26203 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26220 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26246 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26260 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26284 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26297 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26324 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26868 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26874 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26878 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26879 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26880 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26886 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26905 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26963 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26967 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26973 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26981 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26994 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27199 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27256 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27259 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27262 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27263 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27264 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27290 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27297 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27309 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27318 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27338 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27361 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27367 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27371 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27390 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27428 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27472 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27506 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27508 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27509 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27515 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27517 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27529 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27542 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27554 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27565 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27584 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27597 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27619 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27626 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27638 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27643 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27688 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27716 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27731 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27779 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28027 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28052 | 14 | — | 0380-user-definitions.js |
| noteNames | 28067 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28086 | 8 | — | 0380-user-definitions.js |
| noArgument | 28095 | 1 | — | 0380-user-definitions.js |
| savedForm | 28097 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28102 | 30 | — | 0380-user-definitions.js |
| renameDef | 28136 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28147 | 5 | — | 0380-user-definitions.js |
| defsNow | 28185 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28191 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28207 | 1 | — | 0380-user-definitions.js |
| openDefs | 28208 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28363 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28371 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28390 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28418 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28428 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28429 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28438 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28449 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28459 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28503 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28524 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28536 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28549 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28562 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28563 | 28 | — | 0400-history-search-selection.js |
| selKey | 28596 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28597 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28621 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28646 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28654 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28683 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28690 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28704 | 15 | — | 0400-history-search-selection.js |
| selMore | 28719 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28792 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28797 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28809 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28810 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28826 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28835 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28865 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28879 | 7 | — | 0410-memory-keys.js |
| showMemory | 28886 | 12 | — | 0410-memory-keys.js |
| memOp | 28904 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28924 | 1 | — | 0410-memory-keys.js |
| memRecall | 28933 | 3 | — | 0410-memory-keys.js |
| memAdd | 28938 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 29009 | 11 | — | 0420-what-is-new.js |
| NEWS_231 | 29020 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 29034 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29051 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29056 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29073 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29083 | 5 | — | 0420-what-is-new.js |
| CARDS | 29090 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29099 | 5 | — | 0420-what-is-new.js |
| closeNews | 29106 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29107 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29151 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29174 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29175 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29178 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29189 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29191 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29219 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29225 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29233 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29238 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29247 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29297 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29299 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29315 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29325 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29335 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29343 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29345 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29366 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29388 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29406 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29415 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29432 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29435 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29441 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29450 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29460 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29471 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29496 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29500 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29507 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29528 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29529 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29543 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29549 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29555 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29570 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29674 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29681 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29709 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29715 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29724 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29731 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29738 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29744 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29749 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29754 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29755 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29756 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29765 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29770 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29781 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29788 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29812 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29815 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29832 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29863 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29873 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29878 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29881 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29884 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29888 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29899 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29918 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30140 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30157 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30159 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30167 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30171 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30178 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30187 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30194 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30201 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30224 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30225 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30229 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30241 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30255 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30317 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30350 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30437 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30450 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30487 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30489 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30491 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30494 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30501 | 1 | — | 0440-everyday-calculations.js |
| grown | 30504 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30506 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30585 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30587 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30626 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30633 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30635 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30636 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30638 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30638 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30640 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30642 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30645 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30649 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30649 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30651 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30652 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30653 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30655 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30657 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30670 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30674 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30675 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30679 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30738 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30748 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30758 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30856 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30930 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30979 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31056 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31100 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31110 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31170 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31177 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31179 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31199 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31200 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31201 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31203 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31206 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31207 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31253 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31268 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31272 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31278 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31284 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31331 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31347 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31349 | 5 | — | 0460-statistics-1.js |
| statNum | 31355 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31370 | 5 | — | 0460-statistics-1.js |
| statVal | 31379 | 4 | — | 0460-statistics-1.js |
| statPlain | 31391 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31402 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31414 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31426 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31439 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31446 | 4 | — | 0460-statistics-1.js |
| statMedian | 31456 | 1 | — | 0460-statistics-1.js |
| statSum | 31460 | 5 | — | 0460-statistics-1.js |
| statOne | 31466 | 17 | — | 0460-statistics-1.js |
| allSame | 31486 | 1 | — | 0460-statistics-1.js |
| statLine | 31489 | 17 | — | 0460-statistics-1.js |
| statR2 | 31508 | 10 | — | 0460-statistics-1.js |
| statModels | 31519 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31636 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31650 | 1 | — | 0460-statistics-1.js |
| notePut | 31651 | 1 | — | 0460-statistics-1.js |
| noteSum | 31652 | 1 | — | 0460-statistics-1.js |
| cellPut | 31655 | 1 | — | 0460-statistics-1.js |
| cellSum | 31656 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31657 | 21 | — | 0460-statistics-1.js |
| slipKey | 31706 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31708 | 155 | — | 0460-statistics-1.js |
| importDecode | 31880 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31898 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31919 | 7 | — | 0460-statistics-1.js |
| importParse | 31927 | 33 | — | 0460-statistics-1.js |
| importFailText | 31960 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31974 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31989 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32065 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32089 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32095 | 2 | — | 0460-statistics-1.js |
| noteWord | 32099 | 1 | — | 0460-statistics-1.js |
| noteUses | 32101 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32115 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32805 | 9 | — | 0470-statistics-2.js |
| DISTS | 32815 | 7 | — | 0470-statistics-2.js |
| distCheck | 32824 | 7 | — | 0470-statistics-2.js |
| distPdf | 32832 | 14 | — | 0470-statistics-2.js |
| distMoments | 32867 | 7 | — | 0470-statistics-2.js |
| distRange | 32874 | 8 | — | 0470-statistics-2.js |
| distExpr | 32888 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32903 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32923 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32966 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32994 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33010 | 8 | — | 0470-statistics-2.js |
| tickNum | 33018 | 1 | — | 0470-statistics-2.js |
| binStep | 33022 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33033 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33035 | 1 | — | 0470-statistics-2.js |
| statsNow | 33041 | 1 | — | 0470-statistics-2.js |
| statsWith | 33048 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33060 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33083 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33097 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33851 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33857 | 5 | — | 0470-statistics-2.js |
| unitKind | 33875 | 1 | — | 0470-statistics-2.js |
| convUnits | 33878 | 1 | — | 0470-statistics-2.js |
| unitShort | 33880 | 1 | — | 0470-statistics-2.js |
| unitName | 33882 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33884 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33885 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33887 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33889 | 4 | — | 0470-statistics-2.js |
| plainText | 33899 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33901 | 6 | — | 0470-statistics-2.js |
| currencySign | 33908 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33915 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33921 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33923 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33926 | 1 | — | 0470-statistics-2.js |
| unitParts | 33928 | 13 | — | 0470-statistics-2.js |
| unitWords | 33942 | 1 | — | 0470-statistics-2.js |
| unitFind | 33944 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33966 | 33 | — | 0470-statistics-2.js |
| openConverter | 34001 | 5 | — | 0470-statistics-2.js |
| convertPane | 34013 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34020 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34482 | 6 | — | 0480-tools-1.js |
| toolTexts | 34493 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34506 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34515 | 4 | — | 0480-tools-1.js |
| toolMoment | 34524 | 1 | — | 0480-tools-1.js |
| toolCopy | 34525 | 1 | — | 0480-tools-1.js |
| toolKeep | 34526 | 1 | — | 0480-tools-1.js |
| toolMemo | 34528 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34529 | 1 | — | 0480-tools-1.js |
| itApi | 34530 | 8 | — | 0480-tools-1.js |
| loadCAD | 34539 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34545 | 4 | — | 0480-tools-1.js |
| cadApi | 34549 | 12 | — | 0480-tools-1.js |
| openCAD | 34561 | 4 | — | 0480-tools-1.js |
| pickCad | 34567 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34592 | 8 | — | 0480-tools-1.js |
| cadArrived | 34600 | 26 | — | 0480-tools-1.js |
| loadAR | 34627 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34630 | 4 | — | 0480-tools-1.js |
| arApi | 34636 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34643 | 3 | — | 0480-tools-1.js |
| loadTech | 34649 | 4 | — | 0480-tools-1.js |
| jsonOf | 34653 | 1 | — | 0480-tools-1.js |
| techApi | 34654 | 23 | — | 0480-tools-1.js |
| openTech | 34677 | 3 | — | 0480-tools-1.js |
| openToolLine | 34681 | 1 | — | 0480-tools-1.js |
| itKindOf | 34686 | 17 | — | 0480-tools-1.js |
| itWork | 34703 | 4 | — | 0480-tools-1.js |
| itPreview | 34708 | 8 | — | 0480-tools-1.js |
| itCommit | 34717 | 13 | — | 0480-tools-1.js |
| updateItBand | 34733 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34749 | 3 | — | 0480-tools-1.js |
| useTool | 34752 | 11 | — | 0480-tools-1.js |
| toolRow | 34763 | 5 | — | 0480-tools-1.js |
| openTools | 34769 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34837 | 2 | — | 0480-tools-1.js |
| PV | 34840 | 23 | — | 0480-tools-1.js |
| PHYS | 34865 | 146 | — | 0480-tools-1.js |
| typedSig | 35013 | 8 | — | 0480-tools-1.js |
| sigRound | 35025 | 17 | — | 0480-tools-1.js |
| unitShow | 35043 | 1 | — | 0480-tools-1.js |
| supNum | 35044 | 1 | — | 0480-tools-1.js |
| unitDim | 35047 | 8 | — | 0480-tools-1.js |
| closedExpr | 35058 | 1 | — | 0480-tools-1.js |
| physValue | 35059 | 16 | — | 0480-tools-1.js |
| physParse | 35076 | 6 | — | 0480-tools-1.js |
| physAsk | 35095 | 1 | — | 0480-tools-1.js |
| physGate | 35097 | 21 | — | 0480-tools-1.js |
| physSolve | 35118 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35170 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35367 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35368 | 1 | — | 0480-tools-1.js |
| prRng | 35371 | 5 | — | 0480-tools-1.js |
| prGcd | 35376 | 1 | — | 0480-tools-1.js |
| prQ | 35377 | 1 | — | 0480-tools-1.js |
| prQtext | 35378 | 1 | — | 0480-tools-1.js |
| prPoly | 35381 | 9 | — | 0480-tools-1.js |
| prMake | 35391 | 75 | — | 0480-tools-1.js |
| prSteps | 35467 | 1 | — | 0480-tools-1.js |
| prAsk | 35468 | 6 | — | 0480-tools-1.js |
| prAnswer | 35475 | 8 | — | 0480-tools-1.js |
| prParts | 35484 | 7 | — | 0480-tools-1.js |
| prJudge | 35492 | 23 | — | 0480-tools-1.js |
| prHint | 35516 | 11 | — | 0480-tools-1.js |
| prRedo | 35527 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35528 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35529 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35533 | 2 | — | 0480-tools-1.js |
| prIsIT | 35535 | 1 | — | 0480-tools-1.js |
| prSub | 35536 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35537 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35538 | 76 | — | 0480-tools-1.js |
| prAskIT | 35614 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35640 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35652 | 18 | — | 0480-tools-1.js |
| prHintIT | 35671 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35699 | 32 | — | 0480-tools-1.js |
| itGoName | 35847 | 6 | — | 0490-tools-2.js |
| itGo | 35853 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35858 | 23 | — | 0490-tools-2.js |
| openITIndex | 35881 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35895 | 13 | — | 0490-tools-2.js |
| prPrint | 35908 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35918 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36028 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36112 | 1 | — | 0490-tools-2.js |
| cardOf | 36121 | 1 | — | 0490-tools-2.js |
| levelName | 36122 | 1 | — | 0490-tools-2.js |
| openLearn | 36123 | 31 | — | 0490-tools-2.js |
| cardGraph | 36155 | 37 | — | 0490-tools-2.js |
| cardExample | 36196 | 18 | — | 0490-tools-2.js |
| cardSection | 36214 | 1 | — | 0490-tools-2.js |
| symLearned | 36231 | 1 | — | 0490-tools-2.js |
| symDictInto | 36232 | 25 | — | 0490-tools-2.js |
| symExample | 36261 | 7 | — | 0490-tools-2.js |
| symSlider | 36269 | 28 | — | 0490-tools-2.js |
| openSymCard | 36298 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36325 | 33 | — | 0490-tools-2.js |
| openCard | 36359 | 34 | — | 0490-tools-2.js |
| autoArgs | 36394 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36395 | 27 | — | 0490-tools-2.js |
| keyWhere | 36426 | 8 | — | 0490-tools-2.js |
| howShown | 36434 | 1 | — | 0490-tools-2.js |
| howGo | 36435 | 1 | — | 0490-tools-2.js |
| howRow | 36436 | 9 | — | 0490-tools-2.js |
| cardForLine | 36446 | 24 | — | 0490-tools-2.js |
| cardKeys | 36471 | 1 | — | 0490-tools-2.js |
| cardHow | 36476 | 7 | — | 0490-tools-2.js |
| lsE | 36484 | 1 | — | 0490-tools-2.js |
| lsS | 36485 | 1 | — | 0490-tools-2.js |
| ownText | 36487 | 1 | — | 0490-tools-2.js |
| lessonFill | 36498 | 10 | — | 0490-tools-2.js |
| prHow | 36510 | 1 | — | 0490-tools-2.js |
| unitSheet | 36513 | 10 | — | 0490-tools-2.js |
| newestLine | 36526 | 1 | — | 0490-tools-2.js |
| openToolId | 36527 | 1 | — | 0490-tools-2.js |
| open3dTry | 36535 | 7 | — | 0490-tools-2.js |
| needLine | 36542 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36543 | 36 | — | 0490-tools-2.js |
| openAppCard | 36579 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36598 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36603 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36611 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36623 | 8 | — | 0500-lists.js |
| openLists | 36631 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36655 | 2 | — | 0510-result-actions.js |
| copyActs | 36657 | 1 | — | 0510-result-actions.js |
| valueSheet | 36658 | 6 | — | 0510-result-actions.js |
| resultSheet | 36672 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36685 | 7 | — | 0510-result-actions.js |
| keepResult | 36700 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36710 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36886 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37094 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37136 | 1 | — | 0520-settings.js |
| updateChips | 37137 | 12 | — | 0520-settings.js |
| fitBar | 37157 | 6 | — | 0520-settings.js |
| fitEntry | 37182 | 28 | — | 0520-settings.js |
| fieldInSight | 37212 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37222 | 10 | — | 0520-settings.js |
| precisionOther | 37233 | 6 | — | 0520-settings.js |
| cycle | 37239 | 7 | — | 0520-settings.js |
| quickNow | 37250 | 1 | — | 0520-settings.js |
| quickSheet | 37251 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37273 | 6 | — | 0520-settings.js |
| saveSettings | 37284 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37302 | 5 | — | 0530-about.js |
| shareApp | 37308 | 6 | — | 0530-about.js |
| sendFeedback | 37316 | 9 | — | 0530-about.js |
| openAbout | 37325 | 53 | — | 0530-about.js |
| loadLicenses | 37379 | 10 | — | 0530-about.js |
| openLicenses | 37389 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37418 | 1 | — | 0540-pro.js |
| proPrompt | 37424 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37461 | 5 | — | 0540-pro.js |
| openTerms | 37469 | 1 | — | 0540-pro.js |
| cautionLine | 37475 | 4 | — | 0540-pro.js |
| joinSentences | 37480 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37485 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37497 | 1 | — | 0540-pro.js |
| PRO_LINE | 37499 | 24 | — | 0540-pro.js |
| PRO_INFO | 37524 | 32 | — | 0540-pro.js |
| proFeatures | 37560 | 7 | — | 0540-pro.js |
| proIco | 37590 | 6 | — | 0540-pro.js |
| freeFeatures | 37597 | 6 | — | 0540-pro.js |
| openPro | 37603 | 7 | — | 0540-pro.js |
| proStrip | 37614 | 18 | — | 0540-pro.js |
| fillPro | 37632 | 78 | — | 0540-pro.js |
| buyPro | 37710 | 4 | — | 0540-pro.js |
| restorePro | 37714 | 5 | — | 0540-pro.js |
| proChanged | 37720 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37736 | 30 | — | 0550-export.js |
| plainNumber | 37771 | 4 | — | 0550-export.js |
| clearHistImport | 37783 | 4 | histImport | 0550-export.js |
| importHistory | 37787 | 6 | histImport | 0550-export.js |
| csvContext | 37808 | 6 | — | 0550-export.js |
| readContext | 37814 | 13 | — | 0550-export.js |
| mapSnapshot | 37827 | 1 | — | 0550-export.js |
| fitFormOk | 37832 | 1 | — | 0550-export.js |
| histArith | 37833 | 1 | — | 0550-export.js |
| histValueOk | 37834 | 1 | — | 0550-export.js |
| saysExact | 37837 | 1 | — | 0550-export.js |
| keptValueOk | 37838 | 1 | — | 0550-export.js |
| histDec | 37846 | 1 | — | 0550-export.js |
| histKindCell | 37854 | 1 | — | 0550-export.js |
| histValueCell | 37862 | 1 | — | 0550-export.js |
| histSolFits | 37865 | 9 | — | 0550-export.js |
| histValueFits | 37877 | 21 | — | 0550-export.js |
| histToolFromFile | 37902 | 15 | — | 0550-export.js |
| exprForm | 37921 | 1 | — | 0550-export.js |
| histKeyExpr | 37922 | 1 | — | 0550-export.js |
| histFromComma | 37924 | 7 | — | 0550-export.js |
| histFromFile | 37935 | 6 | — | 0550-export.js |
| histExprFromFile | 37944 | 4 | — | 0550-export.js |
| histMinute | 37950 | 1 | — | 0550-export.js |
| histFileSame | 37963 | 23 | — | 0550-export.js |
| histAnswerKey | 37989 | 6 | — | 0550-export.js |
| histSameLine | 37998 | 2 | — | 0550-export.js |
| renumberRead | 38004 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38019 | 6 | — | 0550-export.js |
| parseHistoryFile | 38026 | 98 | — | 0550-export.js |
| histCsvKey | 38149 | 1 | — | 0550-export.js |
| readHistoryFile | 38158 | 85 | histPinned | 0550-export.js |
| historyFileText | 38247 | 1 | — | 0550-export.js |
| exportHistory | 38250 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38274 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38279 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38287 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38297 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38303 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38312 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38330 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38360 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38383 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38395 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38406 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38444 | 7 | — | 0570-back-pause.js |
| resetKeys | 38455 | 5 | — | 0570-back-pause.js |
| resetSheet | 38460 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38485 | 12 | — | 0570-back-pause.js |
| undoReady | 38499 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38503 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38505 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38508 | 7 | — | 0570-back-pause.js |
| resetAll | 38515 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38545 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38554 | 23 | — | 0570-back-pause.js |
| defsOf | 38577 | 1 | — | 0570-back-pause.js |
| namesGone | 38579 | 10 | — | 0570-back-pause.js |
| putBackLater | 38592 | 7 | — | 0570-back-pause.js |
| lostSheet | 38601 | 10 | — | 0570-back-pause.js |
| resetUndo | 38611 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38672 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38681 | 4 | — | 0570-back-pause.js |
| plainObj | 38685 | 1 | — | 0570-back-pause.js |
| keptInner | 38687 | 1 | — | 0570-back-pause.js |
| nameOk | 38689 | 1 | — | 0570-back-pause.js |
| textOk | 38690 | 1 | — | 0570-back-pause.js |
| defVarOk | 38691 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38692 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38695 | 2 | — | 0570-back-pause.js |
| backupValue | 38698 | 57 | — | 0570-back-pause.js |
| backupCheck | 38758 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38807 | 4 | — | 0570-back-pause.js |
| utf8Size | 38832 | 10 | — | 0570-back-pause.js |
| megabytes | 38842 | 1 | — | 0570-back-pause.js |
| groupedInt | 38843 | 1 | — | 0570-back-pause.js |
| backupOver | 38845 | 35 | — | 0570-back-pause.js |
| backupData | 38881 | 24 | — | 0570-back-pause.js |
| backupExport | 38905 | 31 | — | 0570-back-pause.js |
| backupSaved | 38937 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38951 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38969 | 13 | — | 0570-back-pause.js |
| backupArrived | 38983 | 7 | — | 0570-back-pause.js |
| backupSheet | 38991 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39021 | 1 | — | 0570-back-pause.js |
| defineEach | 39023 | 13 | — | 0570-back-pause.js |
| backupApply | 39036 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39087 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39088 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39121 | 3 | — | 0580-boot.js |
| activeSkin | 39124 | 1 | — | 0580-boot.js |
| skinFace | 39126 | 6 | — | 0580-boot.js |
| openSettingAt | 39133 | 8 | — | 0580-boot.js |
| openThemes | 39142 | 5 | — | 0580-boot.js |
| closeSkinTip | 39152 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39153 | 21 | skinTip | 0580-boot.js |
| tellBars | 39177 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39187 | 7 | — | 0580-boot.js |
| addKeyHint | 39195 | 4 | — | 0580-boot.js |
| syncKeyHints | 39199 | 6 | — | 0580-boot.js |
| fitKeyHints | 39207 | 13 | — | 0580-boot.js |
| applyTheme | 39221 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39252 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39277 | 19 | — | 0580-boot.js |
| chooseLanguage | 39299 | 5 | — | 0580-boot.js |
| langAutoLabel | 39305 | 5 | — | 0580-boot.js |
| langAutoNote | 39310 | 1 | — | 0580-boot.js |
| setLanguage | 39311 | 25 | — | 0580-boot.js |
| laterScript | 39364 | 23 | — | 0580-boot.js |
| holdTaps | 39389 | 18 | — | 0580-boot.js |
| readKatex | 39408 | 19 | — | 0580-boot.js |
| afterStart | 39428 | 1 | — | 0580-boot.js |
| boot | 39429 | 33 | — | 0580-boot.js |
| startEngine | 39464 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39466 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39511 | 7 | — | 0580-boot.js |
