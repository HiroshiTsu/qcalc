# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,562、ページの関数の一番上の関数 1,815、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24922 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33115 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32133 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26342 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5883 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34038 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24666 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27797 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29936 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14992 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36904 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18374 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27012 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23751 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9870 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21057 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35188 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22744 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21829 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18597 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12394 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23543 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31726 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28226 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19161 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34883 | 146 | tools | 0480-tools-1.js |
| revShells | 17853 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18117 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5179 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15696 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12564 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1931 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2926 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1752 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11612 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1938 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2431 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28407 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8978 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2893 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28520 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32005 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1935 | 60 | 2 | keepLine, releaseKept |
| histSel | 1912 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1940 | 8 | 2 | liveCell, liveCellOff |
| page | 2222 | 8 | 2 | setPage, settingsChanged |
| sugData | 13732 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1914 | 5 | 2 | memAdd, memOp |
| backupTip | 39104 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1912 | 4 | 2 | closeNews, showNews |
| fromBand | 1941 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5805 | 4 | 2 | commit, commitWork |
| stopping | 5805 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39169 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1912 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1940 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2011 | 2 | 2 | autoFold, foldKeys |
| refitT | 903 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 989 | 1 | 2 | openSettings, saveSettings |
| livePending | 1939 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3709 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5805 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13053 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13732 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37798 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38412 | 1 | 2 | fileSaved, saveText |
| S | 952 | 81 | 1 | openSettings |
| NF | 1021 | 46 | 1 | applyNumFmt |
| commaMode | 1021 | 30 | 1 | applyNumFmt |
| engineReady | 3709 | 13 | 1 | tryEngine |
| ansNos | 1770 | 10 | 1 | setAnsNos |
| PRO | 1310 | 6 | 1 | proChanged |
| dualKeys | 2431 | 6 | 1 | applyDualKeys |
| keysFolded | 2475 | 6 | 1 | foldKeys |
| rpnKeys | 2386 | 5 | 1 | buildKeypad |
| histTouching | 1954 | 4 | 1 | histTouchEnd |
| digitsSeen | 29352 | 4 | 1 | digitsMark |
| histReveal | 1944 | 3 | 1 | revealHistLine |
| pinch | 2071 | 3 | 1 | bindPinch |
| engineName | 37310 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1939 | 2 | 1 | showPreview |
| progEl | 2603 | 2 | 1 | progBand |
| rpnEl | 2803 | 2 | 1 | rpnPaint |
| previewTimer | 3709 | 2 | 1 | exprChanged |
| busyTimer | 5805 | 2 | 1 | commitWork |
| flashTimer | 6176 | 2 | 1 | flashRecorded |
| iRad | 16107 | 2 | 1 | computeCurveSolid |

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
| textMax | 881 | 1 | — | 0040-settings.js |
| clampText | 882 | 1 | — | 0040-settings.js |
| textFactor | 883 | 1 | — | 0040-settings.js |
| textScale | 884 | 1 | — | 0040-settings.js |
| histScale | 885 | 1 | — | 0040-settings.js |
| wrapMode | 893 | 1 | — | 0040-settings.js |
| wrapChars | 894 | 1 | — | 0040-settings.js |
| applyWrap | 895 | 5 | — | 0040-settings.js |
| applyTextSize | 904 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 920 | 5 | refitT | 0040-settings.js |
| setTextFactor | 927 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1003 | 4 | — | 0050-number-format.js |
| localeFormat | 1010 | 11 | — | 0050-number-format.js |
| groupLike | 1028 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1043 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1083 | 14 | — | 0050-number-format.js |
| isDigit | 1097 | 1 | — | 0050-number-format.js |
| dotInComma | 1099 | 1 | — | 0050-number-format.js |
| ungroupDots | 1105 | 5 | — | 0050-number-format.js |
| unApart | 1113 | 1 | — | 0050-number-format.js |
| toInternal | 1114 | 12 | — | 0050-number-format.js |
| basedPoint | 1127 | 1 | — | 0050-number-format.js |
| toDisplay | 1132 | 1 | — | 0050-number-format.js |
| answerDisplay | 1134 | 1 | — | 0050-number-format.js |
| withSigns | 1135 | 7 | — | 0050-number-format.js |
| displayed | 1142 | 8 | — | 0050-number-format.js |
| mathSource | 1167 | 13 | — | 0050-number-format.js |
| commaMath | 1181 | 17 | — | 0050-number-format.js |
| decSign | 1199 | 1 | — | 0050-number-format.js |
| digitSpaces | 1211 | 27 | — | 0050-number-format.js |
| groupedRun | 1241 | 11 | — | 0050-number-format.js |
| barsProblem | 1255 | 5 | — | 0050-number-format.js |
| formatProblem | 1261 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1311 | 8 | — | 0060-pro.js |
| proOffered | 1319 | 1 | — | 0060-pro.js |
| hasPro | 1320 | 1 | — | 0060-pro.js |
| proGate | 1391 | 6 | — | 0060-pro.js |
| maxPrecision | 1397 | 1 | — | 0060-pro.js |
| try3dLeft | 1407 | 4 | — | 0060-pro.js |
| can3d | 1411 | 1 | — | 0060-pro.js |
| may3d | 1413 | 1 | — | 0060-pro.js |
| open3dOk | 1415 | 6 | — | 0060-pro.js |
| startTry3d | 1421 | 6 | — | 0060-pro.js |
| endTry3d | 1428 | 7 | — | 0060-pro.js |
| showTry3d | 1435 | 1 | — | 0060-pro.js |
| trycadLeft | 1440 | 1 | — | 0060-pro.js |
| trycadMark | 1444 | 1 | — | 0060-pro.js |
| trycadWasOn | 1445 | 1 | — | 0060-pro.js |
| cadOk | 1446 | 12 | — | 0060-pro.js |
| endTrycad | 1458 | 6 | — | 0060-pro.js |
| left3d | 1466 | 6 | — | 0060-pro.js |
| reviewApi | 1496 | 4 | — | 0060-pro.js |
| reviewRec | 1500 | 1 | — | 0060-pro.js |
| installTime | 1508 | 6 | — | 0060-pro.js |
| reviewWhy | 1515 | 22 | — | 0060-pro.js |
| reviewMoment | 1538 | 6 | — | 0060-pro.js |
| askReview | 1544 | 6 | — | 0060-pro.js |
| reviewNote | 1550 | 1 | — | 0060-pro.js |
| noteUse | 1556 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1561 | 9 | — | 0060-pro.js |
| reviewDone | 1571 | 7 | — | 0060-pro.js |
| decimalsOnly | 1585 | 1 | — | 0060-pro.js |
| withFraction | 1587 | 1 | — | 0060-pro.js |
| optsFor | 1588 | 4 | — | 0060-pro.js |
| addNotes | 1595 | 4 | — | 0060-pro.js |
| exactBeside | 1602 | 4 | — | 0060-pro.js |
| plainerForms | 1606 | 19 | — | 0060-pro.js |
| engineOpts | 1625 | 7 | — | 0060-pro.js |
| timeLimit | 1657 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1675 | 14 | — | 0070-history.js |
| histLineCheck | 1717 | 16 | — | 0070-history.js |
| validAnsNo | 1733 | 1 | — | 0070-history.js |
| histNoOf | 1751 | 1 | — | 0070-history.js |
| numberLines | 1754 | 6 | histNo | 0070-history.js |
| ansSkip | 1769 | 1 | — | 0070-history.js |
| setAnsNos | 1778 | 4 | ansNos | 0070-history.js |
| ansOf | 1784 | 13 | — | 0070-history.js |
| ansFollowHistory | 1799 | 9 | — | 0070-history.js |
| ansOfNow | 1809 | 7 | — | 0070-history.js |
| keepAsAns | 1818 | 15 | — | 0070-history.js |
| ansAgain | 1833 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1856 | 6 | — | 0070-history.js |
| ansNowAt | 1863 | 6 | — | 0070-history.js |
| toAsk | 1884 | 1 | — | 0070-history.js |
| askUses | 1885 | 16 | — | 0070-history.js |
| saveHistoryNow | 1902 | 1 | — | 0070-history.js |
| trimHistory | 1905 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1965 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1971 | 1 | — | 0080-elements-1.js |
| histUser | 1972 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1973 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1999 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2014 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2025 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2047 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2053 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2072 | 1 | — | 0080-elements-1.js |
| pinchApply | 2075 | 9 | — | 0080-elements-1.js |
| freezeLong | 2088 | 9 | — | 0080-elements-1.js |
| thawLong | 2097 | 1 | — | 0080-elements-1.js |
| bindPinch | 2098 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2208 | 1 | — | 0080-elements-1.js |
| makeKey | 2247 | 46 | — | 0080-elements-1.js |
| bindPress | 2296 | 25 | — | 0080-elements-1.js |
| openVarPop | 2324 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2336 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2342 | 1 | — | 0080-elements-1.js |
| symPage | 2346 | 23 | — | 0080-elements-1.js |
| symFields | 2370 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2387 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2433 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2456 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2457 | 12 | — | 0080-elements-1.js |
| foldKeys | 2476 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2492 | 35 | — | 0080-elements-1.js |
| setPage | 2527 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2540 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2553 | 9 | — | 0080-elements-1.js |
| progOn | 2573 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2574 | 4 | — | 0080-elements-1.js |
| progType | 2579 | 7 | — | 0080-elements-1.js |
| progInt | 2587 | 5 | — | 0080-elements-1.js |
| progParts | 2592 | 11 | — | 0080-elements-1.js |
| progBand | 2604 | 10 | progEl | 0080-elements-1.js |
| progSave | 2614 | 1 | — | 0080-elements-1.js |
| rpnClean | 2630 | 10 | — | 0080-elements-1.js |
| rpnItem | 2641 | 8 | — | 0080-elements-1.js |
| rpnLine | 2650 | 1 | — | 0080-elements-1.js |
| rpnFill | 2652 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2659 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2666 | 1 | — | 0080-elements-1.js |
| rpnSave | 2668 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2669 | 1 | — | 0080-elements-1.js |
| rpnKey | 2673 | 7 | — | 0080-elements-1.js |
| rpnArg | 2683 | 14 | — | 0080-elements-1.js |
| rpnWork | 2700 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2710 | 1 | — | 0080-elements-1.js |
| rpnTake | 2711 | 16 | — | 0080-elements-1.js |
| rpnOp | 2727 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2752 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2763 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2774 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2780 | 7 | — | 0080-elements-1.js |
| rpnShown | 2791 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2804 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2833 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2836 | 6 | — | 0080-elements-1.js |
| progRefresh | 2843 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2848 | 37 | — | 0080-elements-1.js |
| offerUndo | 2894 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2899 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2917 | 6 | — | 0080-elements-1.js |
| nfOpts | 2927 | 1 | — | 0080-elements-1.js |
| tgt | 2931 | 1 | — | 0080-elements-1.js |
| boxed | 2931 | 1 | — | 0080-elements-1.js |
| targetChanged | 2934 | 1 | — | 0080-elements-1.js |
| boxSelected | 2936 | 1 | — | 0080-elements-1.js |
| stepOver | 2938 | 1 | — | 0080-elements-1.js |
| insert | 2939 | 34 | — | 0080-elements-1.js |
| naturalKey | 2978 | 17 | — | 0080-elements-1.js |
| naturalMove | 2997 | 11 | — | 0080-elements-1.js |
| mlOn | 3016 | 1 | — | 0080-elements-1.js |
| mlSetup | 3027 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3058 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3060 | 1 | — | 0080-elements-1.js |
| mlFromField | 3064 | 22 | — | 0080-elements-1.js |
| mlPlain | 3086 | 5 | — | 0080-elements-1.js |
| mlChanged | 3093 | 9 | — | 0080-elements-1.js |
| mlText | 3102 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3103 | 2 | — | 0080-elements-1.js |
| mlWords | 3106 | 5 | — | 0080-elements-1.js |
| mlInsert | 3112 | 14 | — | 0080-elements-1.js |
| mlAction | 3127 | 8 | — | 0080-elements-1.js |
| action | 3135 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3225 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3344 | 14 | — | 0080-elements-1.js |
| autosize | 3358 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3380 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3387 | 15 | — | 0080-elements-1.js |
| revealX | 3402 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3425 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3460 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3461 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3497 | 1 | — | 0086-key-modes.js |
| kmParen | 3499 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3505 | 5 | — | 0086-key-modes.js |
| kmBuild | 3510 | 12 | — | 0086-key-modes.js |
| firstModes | 3523 | 5 | — | 0086-key-modes.js |
| kmTitle | 3536 | 1 | — | 0086-key-modes.js |
| kmChoose | 3537 | 5 | — | 0086-key-modes.js |
| kmSet | 3542 | 4 | — | 0086-key-modes.js |
| kmSync | 3547 | 23 | — | 0086-key-modes.js |
| kmLeave | 3571 | 1 | — | 0086-key-modes.js |
| focusExpr | 3572 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3586 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3606 | 9 | — | 0090-elements-2.js |
| givenExpr | 3622 | 52 | — | 0090-elements-2.js |
| stopped | 3675 | 1 | — | 0090-elements-2.js |
| partOnly | 3677 | 14 | — | 0090-elements-2.js |
| leftOver | 3692 | 4 | — | 0090-elements-2.js |
| normalizeField | 3699 | 7 | — | 0090-elements-2.js |
| noteField | 3716 | 9 | — | 0090-elements-2.js |
| stepField | 3725 | 13 | — | 0090-elements-2.js |
| syncTyping | 3740 | 1 | — | 0090-elements-2.js |
| exprChanged | 3741 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3762 | 1 | — | 0090-elements-2.js |
| asRead | 3763 | 1 | — | 0090-elements-2.js |
| treeProblem | 3771 | 28 | — | 0090-elements-2.js |
| isOpen | 3800 | 1 | — | 0090-elements-2.js |
| updateMathView | 3804 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3837 | 9 | — | 0090-elements-2.js |
| mathMarks | 3849 | 9 | — | 0090-elements-2.js |
| naturalSource | 3864 | 8 | — | 0090-elements-2.js |
| revealAt | 3872 | 10 | — | 0090-elements-2.js |
| revealIn | 3883 | 5 | — | 0090-elements-2.js |
| inputNotes | 3934 | 72 | — | 0090-elements-2.js |
| withNotes | 4008 | 10 | — | 0090-elements-2.js |
| previewFor | 4020 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4045 | 9 | — | 0090-elements-2.js |
| previewRefs | 4057 | 9 | — | 0090-elements-2.js |
| stopPreview | 4068 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4069 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4108 | 17 | — | 0090-elements-2.js |
| resultOf | 4127 | 1 | — | 0090-elements-2.js |
| shownText | 4128 | 6 | — | 0090-elements-2.js |
| displayResult | 4134 | 7 | — | 0090-elements-2.js |
| typedAgain | 4145 | 5 | — | 0090-elements-2.js |
| copyResultText | 4150 | 5 | — | 0090-elements-2.js |
| latexOf | 4158 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4192 | 20 | — | 0090-elements-2.js |
| ungroupText | 4214 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4220 | 4 | — | 0090-elements-2.js |
| resultText | 4224 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4235 | 40 | — | 0090-elements-2.js |
| supText | 4288 | 1 | — | 0090-elements-2.js |
| topApprox | 4290 | 13 | — | 0090-elements-2.js |
| answerWords | 4306 | 6 | — | 0090-elements-2.js |
| resultLines | 4313 | 7 | — | 0090-elements-2.js |
| hasUnits | 4321 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4329 | 7 | — | 0090-elements-2.js |
| numberNodes | 4339 | 41 | — | 0090-elements-2.js |
| plainInto | 4381 | 14 | — | 0090-elements-2.js |
| groupText | 4401 | 14 | — | 0090-elements-2.js |
| mathWords | 4419 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4483 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4514 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4551 | 7 | — | 0090-elements-2.js |
| showResult | 4558 | 20 | — | 0090-elements-2.js |
| showReply | 4578 | 1 | — | 0090-elements-2.js |
| fitLines | 4581 | 34 | — | 0090-elements-2.js |
| isMathWord | 4618 | 1 | — | 0090-elements-2.js |
| mathResult | 4621 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4836 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4837 | 6 | — | 0090-elements-2.js |
| argName | 4923 | 8 | — | 0090-elements-2.js |
| argNames | 4931 | 1 | — | 0090-elements-2.js |
| kindText | 4932 | 7 | — | 0090-elements-2.js |
| localMessage | 4941 | 16 | — | 0090-elements-2.js |
| sayable | 4965 | 1 | — | 0090-elements-2.js |
| POLE | 4966 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4967 | 1 | — | 0090-elements-2.js |
| typedCall | 4969 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4973 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4984 | 1 | — | 0100-giac-1.js |
| casKind | 4988 | 4 | — | 0100-giac-1.js |
| lateReply | 4992 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4994 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5007 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5008 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5018 | 7 | — | 0100-giac-1.js |
| casHint | 5026 | 13 | — | 0100-giac-1.js |
| casLoad | 5042 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5046 | 9 | — | 0100-giac-1.js |
| casFailText | 5057 | 1 | — | 0100-giac-1.js |
| casPlain | 5064 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5065 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5070 | 6 | — | 0100-giac-1.js |
| casChecks | 5079 | 1 | — | 0100-giac-1.js |
| casSame | 5080 | 1 | — | 0100-giac-1.js |
| casClose | 5080 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5081 | 1 | — | 0100-giac-1.js |
| casCheck | 5081 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5088 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5118 | 21 | — | 0100-giac-1.js |
| casAngled | 5144 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5150 | 16 | — | 0100-giac-1.js |
| casSigned | 5169 | 9 | — | 0100-giac-1.js |
| casTry | 5179 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5327 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5350 | 65 | — | 0100-giac-1.js |
| whyNone | 5416 | 6 | — | 0100-giac-1.js |
| topArgs | 5423 | 10 | — | 0100-giac-1.js |
| orderNote | 5435 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5438 | 1 | — | 0100-giac-1.js |
| engineForm | 5439 | 1 | — | 0100-giac-1.js |
| exactAgain | 5450 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5461 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5499 | 15 | — | 0100-giac-1.js |
| quantityName | 5514 | 1 | — | 0100-giac-1.js |
| dimText | 5516 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5528 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5538 | 11 | — | 0100-giac-1.js |
| targetOf | 5550 | 19 | — | 0100-giac-1.js |
| dimSum | 5570 | 1 | — | 0100-giac-1.js |
| powersOf | 5571 | 1 | — | 0100-giac-1.js |
| sourceOf | 5573 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5592 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5593 | 1 | — | 0100-giac-1.js |
| otherKind | 5594 | 1 | — | 0100-giac-1.js |
| nearKind | 5597 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5655 | 25 | — | 0100-giac-1.js |
| showPreview | 5688 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5700 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5701 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5702 | 39 | — | 0100-giac-1.js |
| inchHint | 5744 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5758 | 1 | — | 0100-giac-1.js |
| symbolNote | 5761 | 21 | — | 0100-giac-1.js |
| inNote | 5783 | 4 | — | 0100-giac-1.js |
| inchNote | 5787 | 10 | — | 0100-giac-1.js |
| cutMessage | 5798 | 6 | — | 0100-giac-1.js |
| STARTING | 5805 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5820 | 1 | — | 0100-giac-1.js |
| fieldStep | 5821 | 1 | — | 0100-giac-1.js |
| later | 5822 | 1 | — | 0100-giac-1.js |
| waits | 5823 | 1 | — | 0100-giac-1.js |
| commit | 5844 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5863 | 5 | — | 0100-giac-1.js |
| unanswered | 5870 | 7 | — | 0100-giac-1.js |
| exactCame | 5880 | 3 | — | 0100-giac-1.js |
| commitWork | 5883 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6168 | 1 | — | 0100-giac-1.js |
| keptStale | 6169 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6173 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6177 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6188 | 11 | — | 0100-giac-1.js |
| keepLine | 6199 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6240 | 20 | — | 0100-giac-1.js |
| releaseKept | 6262 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6294 | 1 | — | 0100-giac-1.js |
| keptCut | 6301 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6352 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6377 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6410 | 16 | — | 0100-giac-1.js |
| definitionKept | 6428 | 23 | — | 0100-giac-1.js |
| definitionMade | 6451 | 11 | — | 0100-giac-1.js |
| setInput | 6462 | 12 | — | 0100-giac-1.js |
| hasAns | 6480 | 1 | — | 0110-giac-2.js |
| ansResolved | 6481 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6502 | 7 | — | 0110-giac-2.js |
| announce | 6534 | 7 | — | 0110-giac-2.js |
| formBoxes | 6567 | 1 | — | 0110-giac-2.js |
| cfRow | 6569 | 1 | — | 0110-giac-2.js |
| cfCol | 6570 | 1 | — | 0110-giac-2.js |
| cfOp | 6571 | 1 | — | 0110-giac-2.js |
| cfBig | 6572 | 1 | — | 0110-giac-2.js |
| cfT | 6573 | 1 | — | 0110-giac-2.js |
| cfLbl | 6574 | 1 | — | 0110-giac-2.js |
| textWidth | 6674 | 1 | — | 0110-giac-2.js |
| cfTeX | 6676 | 1 | — | 0110-giac-2.js |
| renderTeX | 6677 | 4 | — | 0110-giac-2.js |
| scanBox | 6685 | 11 | — | 0110-giac-2.js |
| boxText | 6697 | 5 | — | 0110-giac-2.js |
| asUnknown | 6705 | 5 | — | 0110-giac-2.js |
| formUnknown | 6713 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6715 | 9 | — | 0110-giac-2.js |
| formVar | 6725 | 5 | — | 0110-giac-2.js |
| formValue | 6730 | 10 | — | 0110-giac-2.js |
| eqNames | 6741 | 4 | — | 0110-giac-2.js |
| countEq | 6745 | 1 | — | 0110-giac-2.js |
| formProblems | 6747 | 36 | — | 0110-giac-2.js |
| formMissing | 6784 | 9 | — | 0110-giac-2.js |
| openForm | 6794 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6917 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6979 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7003 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7053 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7057 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7092 | 7 | — | 0110-giac-2.js |
| showCellPos | 7099 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7104 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7133 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7143 | 1 | — | 0110-giac-2.js |
| buildEquations | 7144 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7178 | 2 | — | 0110-giac-2.js |
| removeEquation | 7180 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7191 | 6 | — | 0110-giac-2.js |
| eqSide | 7198 | 5 | — | 0110-giac-2.js |
| solveExpr | 7203 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7217 | 4 | — | 0110-giac-2.js |
| closeForm | 7221 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7233 | 4 | — | 0110-giac-2.js |
| focusBox | 7240 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7249 | 11 | — | 0110-giac-2.js |
| formEnter | 7263 | 17 | — | 0110-giac-2.js |
| formChanged | 7280 | 68 | — | 0110-giac-2.js |
| revealResult | 7352 | 14 | — | 0110-giac-2.js |
| formInsert | 7367 | 17 | — | 0110-giac-2.js |
| formCalculate | 7384 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7417 | 8 | — | 0110-giac-2.js |
| formRestore | 7425 | 8 | — | 0110-giac-2.js |
| formRemember | 7434 | 19 | — | 0110-giac-2.js |
| keepDraft | 7456 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7461 | 5 | — | 0110-giac-2.js |
| formStep | 7467 | 14 | — | 0110-giac-2.js |
| formClear | 7481 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7492 | 23 | — | 0110-giac-2.js |
| matrixCells | 7516 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7526 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7539 | 8 | — | 0110-giac-2.js |
| tableIn | 7556 | 18 | — | 0110-giac-2.js |
| splitRow | 7574 | 1 | — | 0110-giac-2.js |
| pasteValue | 7590 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7598 | 10 | — | 0110-giac-2.js |
| pastedValues | 7609 | 7 | — | 0110-giac-2.js |
| pastedCells | 7617 | 8 | — | 0110-giac-2.js |
| pasteText | 7627 | 6 | — | 0110-giac-2.js |
| clipApi | 7636 | 1 | — | 0110-giac-2.js |
| clipShow | 7639 | 4 | — | 0110-giac-2.js |
| clipLook | 7643 | 8 | — | 0110-giac-2.js |
| clipPaste | 7651 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7664 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7733 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7742 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7771 | 27 | — | 0110-giac-2.js |
| parseBlock | 7799 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7813 | 21 | — | 0110-giac-2.js |
| formPaste | 7834 | 28 | — | 0110-giac-2.js |
| splitTop | 7864 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7875 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7918 | 9 | — | 0110-giac-2.js |
| hasX | 7933 | 1 | — | 0110-giac-2.js |
| r6 | 7934 | 1 | — | 0110-giac-2.js |
| eqVars | 7935 | 4 | — | 0110-giac-2.js |
| formGraphable | 7939 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7959 | 12 | — | 0110-giac-2.js |
| around | 7971 | 1 | — | 0110-giac-2.js |
| pairText | 7973 | 1 | — | 0110-giac-2.js |
| formGraph | 7974 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8058 | 11 | — | 0120-giac-3.js |
| plotSystem | 8070 | 15 | — | 0120-giac-3.js |
| matrixRows | 8096 | 15 | — | 0120-giac-3.js |
| graphRoute | 8111 | 39 | — | 0120-giac-3.js |
| graphOf | 8150 | 23 | — | 0120-giac-3.js |
| graphLabel | 8174 | 2 | — | 0120-giac-3.js |
| plottable | 8181 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8190 | 1 | — | 0120-giac-3.js |
| beforeClose | 8192 | 4 | — | 0120-giac-3.js |
| selectBox | 8198 | 17 | — | 0120-giac-3.js |
| firstPart | 8217 | 1 | — | 0120-giac-3.js |
| referenceParts | 8231 | 1 | — | 0120-giac-3.js |
| referenceText | 8232 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8233 | 1 | — | 0120-giac-3.js |
| lineRefs | 8235 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8236 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8263 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8285 | 1 | — | 0120-giac-3.js |
| asValue | 8288 | 1 | — | 0120-giac-3.js |
| refsPut | 8290 | 23 | — | 0120-giac-3.js |
| putAns | 8319 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8330 | 1 | — | 0120-giac-3.js |
| isOwnName | 8341 | 1 | — | 0120-giac-3.js |
| ansApart | 8342 | 1 | — | 0120-giac-3.js |
| ansFixed | 8343 | 12 | — | 0120-giac-3.js |
| ansNot | 8355 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8369 | 1 | — | 0120-giac-3.js |
| hasConstant | 8402 | 4 | — | 0120-giac-3.js |
| rowValue | 8407 | 9 | — | 0120-giac-3.js |
| wrapValue | 8421 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8424 | 7 | — | 0120-giac-3.js |
| roundHowText | 8432 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8438 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8444 | 1 | — | 0120-giac-3.js |
| sureZeros | 8449 | 6 | — | 0120-giac-3.js |
| endsOf | 8456 | 4 | — | 0120-giac-3.js |
| farFrom | 8461 | 8 | — | 0120-giac-3.js |
| halfUlp | 8470 | 1 | — | 0120-giac-3.js |
| keptValue | 8478 | 11 | — | 0120-giac-3.js |
| applyUnc | 8491 | 1 | — | 0120-giac-3.js |
| settlePM | 8496 | 1 | — | 0120-giac-3.js |
| settleUnc | 8501 | 24 | — | 0120-giac-3.js |
| pmRight | 8542 | 1 | — | 0120-giac-3.js |
| lossKind | 8543 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8558 | 1 | — | 0120-giac-3.js |
| lossFound | 8562 | 18 | — | 0120-giac-3.js |
| settleLoss | 8582 | 35 | — | 0120-giac-3.js |
| lossPreview | 8619 | 6 | — | 0120-giac-3.js |
| decParts | 8627 | 1 | — | 0120-giac-3.js |
| sigDigits | 8629 | 1 | — | 0120-giac-3.js |
| roundSig | 8631 | 1 | — | 0120-giac-3.js |
| decAgree | 8633 | 1 | — | 0120-giac-3.js |
| curPrecision | 8635 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8639 | 1 | — | 0120-giac-3.js |
| ansBack | 8655 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8673 | 1 | — | 0120-giac-3.js |
| bigGet | 8679 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8682 | 1 | — | 0120-giac-3.js |
| bigTried | 8683 | 1 | — | 0120-giac-3.js |
| hpGet | 8684 | 1 | — | 0120-giac-3.js |
| selUnc | 8688 | 5 | — | 0120-giac-3.js |
| lineUsable | 8694 | 1 | — | 0120-giac-3.js |
| refApprox | 8696 | 7 | — | 0120-giac-3.js |
| refineRefs | 8707 | 36 | — | 0120-giac-3.js |
| askExact | 8753 | 8 | — | 0120-giac-3.js |
| askValue | 8761 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8777 | 23 | — | 0120-giac-3.js |
| knowSure | 8802 | 26 | — | 0120-giac-3.js |
| sureRefs | 8829 | 6 | — | 0120-giac-3.js |
| lineAgain | 8840 | 1 | — | 0120-giac-3.js |
| ungrouped | 8841 | 1 | — | 0120-giac-3.js |
| bigExact | 8842 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8883 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8895 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8901 | 4 | — | 0120-giac-3.js |
| insertResult | 8906 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8945 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8954 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8956 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8962 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8963 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8971 | 1 | — | 0120-giac-3.js |
| renderHistory | 8979 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9018 | 6 | — | 0120-giac-3.js |
| drawOlder | 9024 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9042 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9046 | 12 | — | 0120-giac-3.js |
| historyItem | 9059 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9122 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9148 | 16 | — | 0120-giac-3.js |
| oneItems | 9171 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9172 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9173 | 11 | — | 0120-giac-3.js |
| oneLines | 9184 | 14 | — | 0120-giac-3.js |
| edgeFade | 9200 | 6 | — | 0120-giac-3.js |
| fadeSel | 9210 | 1 | — | 0120-giac-3.js |
| fadesIn | 9211 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9224 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9237 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9268 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9320 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9321 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9329 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9364 | 1 | — | 0120-giac-3.js |
| historyMenu | 9365 | 93 | — | 0120-giac-3.js |
| functionOfX | 9460 | 8 | — | 0120-giac-3.js |
| outerParens | 9469 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9484 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9543 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9553 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9565 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9580 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9585 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9598 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9600 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9613 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9616 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9637 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9643 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9644 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9651 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9681 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9682 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9686 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9704 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9822 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9870 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10061 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10123 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10158 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10179 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11293 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11307 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11310 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11316 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11317 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11334 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11338 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11339 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11351 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11361 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11423 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11463 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11596 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11638 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11645 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11646 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11658 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11659 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11660 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11661 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11667 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11693 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11707 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11714 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11730 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11799 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11841 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11850 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11859 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11868 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11878 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11894 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11902 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11908 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11924 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11929 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11941 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11942 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11944 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11947 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11953 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11966 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11967 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11969 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11976 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11997 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12008 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12019 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12040 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12050 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12060 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12067 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12075 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12076 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12125 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12129 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12139 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12188 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12206 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12207 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12208 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12209 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12212 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12217 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12224 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12227 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12240 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12242 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12253 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12261 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12289 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12291 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12305 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12321 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12355 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12369 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12376 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12377 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12389 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12394 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12556 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12566 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12584 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12593 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12614 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12620 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12641 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12647 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12657 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12672 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12704 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12709 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12748 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12778 | 4 | — | 0150-a-line-of-the.js |
| layers | 12782 | 17 | — | 0150-a-line-of-the.js |
| panel | 12801 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12846 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12921 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12929 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12946 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12997 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13027 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13054 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13059 | 14 | — | 0160-examples.js |
| runStarter | 13073 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13083 | 1 | — | 0160-examples.js |
| useExample | 13225 | 4 | — | 0160-examples.js |
| openExamples | 13229 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13265 | 8 | — | 0170-catalogs.js |
| readCatalog | 13280 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13346 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13354 | 7 | — | 0170-catalogs.js |
| catName | 13402 | 1 | — | 0170-catalogs.js |
| openCatalog | 13572 | 67 | — | 0170-catalogs.js |
| localName | 13644 | 8 | — | 0170-catalogs.js |
| catalogRow | 13652 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13692 | 6 | — | 0170-catalogs.js |
| argSep | 13700 | 1 | — | 0170-catalogs.js |
| syntaxText | 13701 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13712 | 4 | — | 0170-catalogs.js |
| useItem | 13716 | 5 | — | 0170-catalogs.js |
| unitText | 13759 | 5 | — | 0170-catalogs.js |
| loadSugData | 13764 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13771 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13799 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13815 | 15 | — | 0170-catalogs.js |
| unitsIn | 13832 | 14 | — | 0170-catalogs.js |
| unitNote | 13846 | 1 | — | 0170-catalogs.js |
| conversionChips | 13886 | 13 | — | 0170-catalogs.js |
| nameChips | 13901 | 40 | — | 0170-catalogs.js |
| unitCategory | 13942 | 4 | — | 0170-catalogs.js |
| showSuggest | 13946 | 11 | — | 0170-catalogs.js |
| applySuggest | 13958 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13985 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14027 | 62 | — | 0170-catalogs.js |
| argContext | 14095 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14113 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14150 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14182 | 1 | — | 0180-plot.js |
| topParts | 14184 | 12 | — | 0180-plot.js |
| topEquals | 14197 | 9 | — | 0180-plot.js |
| polarText | 14207 | 1 | — | 0180-plot.js |
| lineItems | 14209 | 28 | — | 0180-plot.js |
| equal2dKey | 14241 | 1 | — | 0180-plot.js |
| equal2dFor | 14242 | 9 | — | 0180-plot.js |
| plotItems | 14251 | 7 | — | 0180-plot.js |
| itemDefines | 14261 | 1 | — | 0180-plot.js |
| boxKind | 14276 | 1 | — | 0180-plot.js |
| tRange | 14278 | 1 | — | 0180-plot.js |
| sampleCurve | 14280 | 28 | — | 0180-plot.js |
| marchCells | 14310 | 48 | — | 0180-plot.js |
| gridAxis | 14358 | 1 | — | 0180-plot.js |
| computeImplicit | 14360 | 50 | — | 0180-plot.js |
| implicitWindow | 14411 | 8 | — | 0180-plot.js |
| shownExpr | 14422 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14434 | 1 | — | 0190-sliders.js |
| fkLetters | 14437 | 4 | — | 0190-sliders.js |
| sliderLetters | 14441 | 10 | — | 0190-sliders.js |
| withSliders | 14452 | 4 | — | 0190-sliders.js |
| sliderOf | 14459 | 9 | — | 0190-sliders.js |
| sliderSet | 14468 | 5 | — | 0190-sliders.js |
| sliderValues | 14473 | 5 | — | 0190-sliders.js |
| sliderShown | 14478 | 1 | — | 0190-sliders.js |
| sliderBox | 14481 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14609 | 22 | — | 0190-sliders.js |
| sliderGif | 14633 | 39 | — | 0190-sliders.js |
| frameWithBand | 14673 | 12 | — | 0190-sliders.js |
| closedCurve | 14687 | 6 | — | 0190-sliders.js |
| selfCrossings | 14699 | 35 | — | 0190-sliders.js |
| crossesItself | 14734 | 40 | — | 0190-sliders.js |
| polarCover | 14783 | 42 | — | 0190-sliders.js |
| overlapShare | 14825 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14865 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14896 | 1 | — | 0190-sliders.js |
| curveValue | 14897 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14918 | 23 | — | 0190-sliders.js |
| computeCurves | 14941 | 12 | — | 0190-sliders.js |
| curvesBox | 14954 | 8 | — | 0190-sliders.js |
| drawCurves | 14962 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14982 | 10 | — | 0190-sliders.js |
| openPlot | 14992 | 213 | — | 0190-sliders.js |
| openPlotWith | 15213 | 30 | — | 0190-sliders.js |
| askEngine | 15248 | 4 | — | 0190-sliders.js |
| askNumber | 15257 | 4 | — | 0190-sliders.js |
| askText | 15263 | 1 | — | 0190-sliders.js |
| withoutC | 15267 | 8 | — | 0190-sliders.js |
| applyPending | 15276 | 45 | — | 0190-sliders.js |
| compute | 15321 | 98 | — | 0190-sliders.js |
| autoView | 15419 | 50 | — | 0190-sliders.js |
| ctlRoom | 15470 | 4 | — | 0190-sliders.js |
| withoutRoom | 15475 | 5 | — | 0190-sliders.js |
| gifRoom | 15481 | 5 | — | 0190-sliders.js |
| niceStep | 15486 | 6 | — | 0190-sliders.js |
| fmt | 15493 | 7 | — | 0190-sliders.js |
| gridValues | 15502 | 8 | — | 0190-sliders.js |
| viewOk | 15511 | 4 | — | 0190-sliders.js |
| draw | 15515 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15626 | 27 | — | 0190-sliders.js |
| shortValue | 15655 | 10 | — | 0190-sliders.js |
| zoom | 15665 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15696 | 134 | — | 0190-sliders.js |
| showPoint | 15830 | 22 | — | 0190-sliders.js |
| setItems | 15853 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15885 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15933 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15934 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15939 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15955 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15959 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15960 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15975 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16004 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16018 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16043 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16105 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16110 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16111 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16113 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16117 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16129 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16143 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16149 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16158 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16184 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16202 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16226 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16238 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16247 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16250 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16252 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16260 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16280 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16303 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16311 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16313 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16327 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16353 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16355 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16361 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16383 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16385 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16405 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16428 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16434 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16441 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16463 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16494 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16500 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16510 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16542 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16562 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16564 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16574 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16592 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16600 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16607 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16624 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16636 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16649 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16651 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16656 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16662 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16663 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16665 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16666 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16673 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16683 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16691 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16743 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16764 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16769 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16777 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16792 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16824 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16893 | 65 | — | 0230-area.js |
| syncAreaBox | 16959 | 8 | — | 0230-area.js |
| setAreaOpen | 16969 | 11 | — | 0230-area.js |
| revToggled | 16982 | 11 | — | 0230-area.js |
| revFailed | 17001 | 6 | — | 0230-area.js |
| revLit | 17007 | 1 | — | 0230-area.js |
| revTo3d | 17008 | 25 | — | 0230-area.js |
| revHint | 17035 | 13 | — | 0230-area.js |
| revReady | 17050 | 7 | — | 0230-area.js |
| buildShapes | 17061 | 27 | — | 0230-area.js |
| buildShapes2d | 17088 | 1 | — | 0230-area.js |
| drawShape2d | 17091 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17103 | 23 | — | 0230-area.js |
| areaG | 17126 | 1 | — | 0230-area.js |
| areaTyped | 17130 | 1 | — | 0230-area.js |
| areaPairChanged | 17131 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17203 | 16 | — | 0230-area.js |
| findCrossings | 17223 | 44 | — | 0230-area.js |
| crossingsOver | 17270 | 12 | — | 0230-area.js |
| short | 17283 | 1 | — | 0230-area.js |
| splitRoots | 17285 | 8 | — | 0230-area.js |
| computeArea | 17296 | 12 | — | 0230-area.js |
| areaNotDrawn | 17309 | 10 | — | 0230-area.js |
| areaKey | 17320 | 4 | — | 0230-area.js |
| showAreaMode | 17324 | 7 | — | 0230-area.js |
| setAreaMode | 17331 | 11 | — | 0230-area.js |
| revealArea | 17343 | 9 | — | 0230-area.js |
| computeAreaOnly | 17353 | 95 | — | 0230-area.js |
| seriesY | 17450 | 11 | — | 0230-area.js |
| drawArea | 17461 | 88 | — | 0230-area.js |
| fmtK | 17550 | 5 | — | 0230-area.js |
| revState | 17556 | 4 | — | 0230-area.js |
| revUndoable | 17560 | 12 | — | 0230-area.js |
| revRestore | 17572 | 7 | — | 0230-area.js |
| revOpen | 17580 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17599 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17600 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17602 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17607 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17619 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17622 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17635 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17650 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17699 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17706 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17713 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17724 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17747 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17768 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17782 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17792 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17796 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17851 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17853 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17999 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18026 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18117 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18263 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18295 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18308 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18324 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18325 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18327 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18339 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18352 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18359 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18363 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18374 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18580 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18597 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18763 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18781 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18784 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18808 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18828 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18835 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18860 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18873 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18939 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19052 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19087 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19100 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19130 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19152 | 1 | — | 0260-volume.js |
| shapeTo3d | 19154 | 7 | — | 0260-volume.js |
| buildVolume3d | 19161 | 146 | — | 0260-volume.js |
| volumeAuto | 19309 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19321 | 7 | — | 0260-volume.js |
| drawSphere | 19330 | 26 | — | 0260-volume.js |
| clearVolume | 19357 | 8 | — | 0260-volume.js |
| setVolumeShade | 19367 | 15 | — | 0260-volume.js |
| solidNow | 19390 | 7 | — | 0260-volume.js |
| showSolidValues | 19397 | 17 | — | 0260-volume.js |
| solidRefresh | 19415 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19420 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19427 | 30 | — | 0260-volume.js |
| volumeSetup | 19458 | 10 | — | 0260-volume.js |
| realRegion | 19478 | 10 | — | 0260-volume.js |
| findRealRegion | 19488 | 58 | — | 0260-volume.js |
| signChanges | 19547 | 9 | — | 0260-volume.js |
| polar | 19556 | 1 | — | 0260-volume.js |
| regionExpr | 19559 | 6 | — | 0260-volume.js |
| regionNumeric | 19567 | 10 | — | 0260-volume.js |
| regionDigits | 19578 | 1 | — | 0260-volume.js |
| regionExact | 19584 | 1 | — | 0260-volume.js |
| regionIntegral | 19587 | 8 | — | 0260-volume.js |
| aboutValue | 19596 | 1 | — | 0260-volume.js |
| computeVolume | 19599 | 32 | — | 0260-volume.js |
| encOffer | 19634 | 9 | — | 0260-volume.js |
| computeSurface | 19645 | 71 | — | 0260-volume.js |
| encD | 19739 | 1 | — | 0260-volume.js |
| encGrid | 19741 | 5 | — | 0260-volume.js |
| encParts | 19747 | 22 | — | 0260-volume.js |
| encEdge | 19771 | 14 | — | 0260-volume.js |
| nearSimples | 19786 | 12 | — | 0260-volume.js |
| nearSimple | 19798 | 1 | — | 0260-volume.js |
| shiftSq | 19800 | 1 | — | 0260-volume.js |
| encValues | 19802 | 1 | — | 0260-volume.js |
| encRound | 19804 | 39 | — | 0260-volume.js |
| encRect | 19845 | 33 | — | 0260-volume.js |
| encSum | 19880 | 28 | — | 0260-volume.js |
| encNumeric | 19910 | 6 | — | 0260-volume.js |
| encText | 19917 | 12 | — | 0260-volume.js |
| encExpr | 19931 | 13 | — | 0260-volume.js |
| encIntegral | 19946 | 20 | — | 0260-volume.js |
| encRegion | 19969 | 34 | — | 0260-volume.js |
| computeEnclosed | 20004 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20094 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20095 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20108 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20120 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20141 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20143 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20243 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20316 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20333 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20333 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20335 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20343 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20358 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20366 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20372 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20407 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20417 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20429 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20513 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20519 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20528 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20607 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20609 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20618 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20643 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20674 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20740 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20760 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20773 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20784 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20785 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20791 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20849 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20850 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20850 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20851 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20852 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20853 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20854 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20891 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20905 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20906 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20912 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20936 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20945 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20980 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20987 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20990 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20997 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21015 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21022 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21050 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21056 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21057 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21247 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21260 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21310 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21318 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21334 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21368 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21386 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21387 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21394 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21400 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21412 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21417 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21432 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21451 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21472 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21522 | 10 | — | 0290-3d-plot-1.js |
| labText | 21533 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21536 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21537 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21548 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21563 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21568 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21587 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21602 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21631 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21633 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21635 | 1 | — | 0290-3d-plot-1.js |
| digits | 21637 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21647 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21651 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21658 | 29 | — | 0290-3d-plot-1.js |
| digText | 21688 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21697 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21699 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21701 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21705 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21717 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21797 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21806 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21822 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21829 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22002 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22029 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22058 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22079 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22091 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22104 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22117 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22175 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22178 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22207 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22285 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22316 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22357 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22402 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22409 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22415 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22424 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22429 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22435 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22436 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22437 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22441 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22442 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22443 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22451 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22503 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22527 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22584 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22614 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22647 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22671 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22678 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22737 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22744 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22955 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22974 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23017 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23020 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23021 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23023 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23027 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23033 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23148 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23197 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23217 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23352 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23365 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23422 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23543 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23708 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23751 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23952 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23973 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23975 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23986 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24005 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24036 | 1 | — | 0310-3d-plot-3.js |
| pp | 24038 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24041 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24048 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24058 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24065 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24103 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24143 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24151 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24158 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24188 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24190 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24197 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24214 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24228 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24303 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24418 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24488 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24517 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24570 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24595 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24654 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24666 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24918 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24922 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25709 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25722 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25743 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25774 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25994 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25995 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25997 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26006 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26007 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26009 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26012 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26013 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26019 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26030 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26031 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26044 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26077 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26091 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26111 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26134 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26158 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26178 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26195 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26200 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26206 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26220 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26221 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26238 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26264 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26278 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26302 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26315 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26342 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26886 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26892 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26896 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26897 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26898 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26904 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26923 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26981 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26985 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26991 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26999 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27012 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27217 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27274 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27277 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27280 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27281 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27282 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27308 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27315 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27327 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27336 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27356 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27379 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27385 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27389 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27408 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27446 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27490 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27524 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27526 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27527 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27533 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27535 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27547 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27560 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27572 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27583 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27602 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27615 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27637 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27644 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27656 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27661 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27706 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27734 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27749 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27797 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28045 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28070 | 14 | — | 0380-user-definitions.js |
| noteNames | 28085 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28104 | 8 | — | 0380-user-definitions.js |
| noArgument | 28113 | 1 | — | 0380-user-definitions.js |
| savedForm | 28115 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28120 | 30 | — | 0380-user-definitions.js |
| renameDef | 28154 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28165 | 5 | — | 0380-user-definitions.js |
| defsNow | 28203 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28209 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28225 | 1 | — | 0380-user-definitions.js |
| openDefs | 28226 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28381 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28389 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28408 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28436 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28446 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28447 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28456 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28467 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28477 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28521 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28542 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28554 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28567 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28580 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28581 | 28 | — | 0400-history-search-selection.js |
| selKey | 28614 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28615 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28639 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28664 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28672 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28701 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28708 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28722 | 15 | — | 0400-history-search-selection.js |
| selMore | 28737 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28810 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28815 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28827 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28828 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28844 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28853 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28883 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28897 | 7 | — | 0410-memory-keys.js |
| showMemory | 28904 | 12 | — | 0410-memory-keys.js |
| memOp | 28922 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28942 | 1 | — | 0410-memory-keys.js |
| memRecall | 28951 | 3 | — | 0410-memory-keys.js |
| memAdd | 28956 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 29027 | 11 | — | 0420-what-is-new.js |
| NEWS_231 | 29038 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 29052 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29069 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29074 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29091 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29101 | 5 | — | 0420-what-is-new.js |
| CARDS | 29108 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29117 | 5 | — | 0420-what-is-new.js |
| closeNews | 29124 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29125 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29169 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29192 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29193 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29196 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29207 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29209 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29237 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29243 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29251 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29256 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29265 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29315 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29317 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29333 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29343 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29353 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29361 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29363 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29384 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29406 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29424 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29433 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29450 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29453 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29459 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29468 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29478 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29489 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29514 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29518 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29525 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29546 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29547 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29561 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29567 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29573 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29588 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29692 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29699 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29727 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29733 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29742 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29749 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29756 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29762 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29767 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29772 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29773 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29774 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29783 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29788 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29799 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29806 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29830 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29833 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29850 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29881 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29891 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29896 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29899 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29902 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29906 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29917 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29936 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30158 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30175 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30177 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30185 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30189 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30196 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30205 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30212 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30219 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30242 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30243 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30247 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30259 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30273 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30335 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30368 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30455 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30468 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30505 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30507 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30509 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30512 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30519 | 1 | — | 0440-everyday-calculations.js |
| grown | 30522 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30524 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30603 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30605 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30644 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30651 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30653 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30654 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30656 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30656 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30658 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30660 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30663 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30667 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30667 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30669 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30670 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30671 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30673 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30675 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30688 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30692 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30693 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30697 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30756 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30766 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30776 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30874 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30948 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30997 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31074 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31118 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31128 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31188 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31195 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31197 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31217 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31218 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31219 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31221 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31224 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31225 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31271 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31286 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31290 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31296 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31302 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31349 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31365 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31367 | 5 | — | 0460-statistics-1.js |
| statNum | 31373 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31388 | 5 | — | 0460-statistics-1.js |
| statVal | 31397 | 4 | — | 0460-statistics-1.js |
| statPlain | 31409 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31420 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31432 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31444 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31457 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31464 | 4 | — | 0460-statistics-1.js |
| statMedian | 31474 | 1 | — | 0460-statistics-1.js |
| statSum | 31478 | 5 | — | 0460-statistics-1.js |
| statOne | 31484 | 17 | — | 0460-statistics-1.js |
| allSame | 31504 | 1 | — | 0460-statistics-1.js |
| statLine | 31507 | 17 | — | 0460-statistics-1.js |
| statR2 | 31526 | 10 | — | 0460-statistics-1.js |
| statModels | 31537 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31654 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31668 | 1 | — | 0460-statistics-1.js |
| notePut | 31669 | 1 | — | 0460-statistics-1.js |
| noteSum | 31670 | 1 | — | 0460-statistics-1.js |
| cellPut | 31673 | 1 | — | 0460-statistics-1.js |
| cellSum | 31674 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31675 | 21 | — | 0460-statistics-1.js |
| slipKey | 31724 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31726 | 155 | — | 0460-statistics-1.js |
| importDecode | 31898 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31916 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31937 | 7 | — | 0460-statistics-1.js |
| importParse | 31945 | 33 | — | 0460-statistics-1.js |
| importFailText | 31978 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31992 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32007 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32083 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32107 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32113 | 2 | — | 0460-statistics-1.js |
| noteWord | 32117 | 1 | — | 0460-statistics-1.js |
| noteUses | 32119 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32133 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32823 | 9 | — | 0470-statistics-2.js |
| DISTS | 32833 | 7 | — | 0470-statistics-2.js |
| distCheck | 32842 | 7 | — | 0470-statistics-2.js |
| distPdf | 32850 | 14 | — | 0470-statistics-2.js |
| distMoments | 32885 | 7 | — | 0470-statistics-2.js |
| distRange | 32892 | 8 | — | 0470-statistics-2.js |
| distExpr | 32906 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32921 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32941 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32984 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33012 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33028 | 8 | — | 0470-statistics-2.js |
| tickNum | 33036 | 1 | — | 0470-statistics-2.js |
| binStep | 33040 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33051 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33053 | 1 | — | 0470-statistics-2.js |
| statsNow | 33059 | 1 | — | 0470-statistics-2.js |
| statsWith | 33066 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33078 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33101 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33115 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33869 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33875 | 5 | — | 0470-statistics-2.js |
| unitKind | 33893 | 1 | — | 0470-statistics-2.js |
| convUnits | 33896 | 1 | — | 0470-statistics-2.js |
| unitShort | 33898 | 1 | — | 0470-statistics-2.js |
| unitName | 33900 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33902 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33903 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33905 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33907 | 4 | — | 0470-statistics-2.js |
| plainText | 33917 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33919 | 6 | — | 0470-statistics-2.js |
| currencySign | 33926 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33933 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33939 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33941 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33944 | 1 | — | 0470-statistics-2.js |
| unitParts | 33946 | 13 | — | 0470-statistics-2.js |
| unitWords | 33960 | 1 | — | 0470-statistics-2.js |
| unitFind | 33962 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33984 | 33 | — | 0470-statistics-2.js |
| openConverter | 34019 | 5 | — | 0470-statistics-2.js |
| convertPane | 34031 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34038 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34500 | 6 | — | 0480-tools-1.js |
| toolTexts | 34511 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34524 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34533 | 4 | — | 0480-tools-1.js |
| toolMoment | 34542 | 1 | — | 0480-tools-1.js |
| toolCopy | 34543 | 1 | — | 0480-tools-1.js |
| toolKeep | 34544 | 1 | — | 0480-tools-1.js |
| toolMemo | 34546 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34547 | 1 | — | 0480-tools-1.js |
| itApi | 34548 | 8 | — | 0480-tools-1.js |
| loadCAD | 34557 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34563 | 4 | — | 0480-tools-1.js |
| cadApi | 34567 | 12 | — | 0480-tools-1.js |
| openCAD | 34579 | 4 | — | 0480-tools-1.js |
| pickCad | 34585 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34610 | 8 | — | 0480-tools-1.js |
| cadArrived | 34618 | 26 | — | 0480-tools-1.js |
| loadAR | 34645 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34648 | 4 | — | 0480-tools-1.js |
| arApi | 34654 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34661 | 3 | — | 0480-tools-1.js |
| loadTech | 34667 | 4 | — | 0480-tools-1.js |
| jsonOf | 34671 | 1 | — | 0480-tools-1.js |
| techApi | 34672 | 23 | — | 0480-tools-1.js |
| openTech | 34695 | 3 | — | 0480-tools-1.js |
| openToolLine | 34699 | 1 | — | 0480-tools-1.js |
| itKindOf | 34704 | 17 | — | 0480-tools-1.js |
| itWork | 34721 | 4 | — | 0480-tools-1.js |
| itPreview | 34726 | 8 | — | 0480-tools-1.js |
| itCommit | 34735 | 13 | — | 0480-tools-1.js |
| updateItBand | 34751 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34767 | 3 | — | 0480-tools-1.js |
| useTool | 34770 | 11 | — | 0480-tools-1.js |
| toolRow | 34781 | 5 | — | 0480-tools-1.js |
| openTools | 34787 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34855 | 2 | — | 0480-tools-1.js |
| PV | 34858 | 23 | — | 0480-tools-1.js |
| PHYS | 34883 | 146 | — | 0480-tools-1.js |
| typedSig | 35031 | 8 | — | 0480-tools-1.js |
| sigRound | 35043 | 17 | — | 0480-tools-1.js |
| unitShow | 35061 | 1 | — | 0480-tools-1.js |
| supNum | 35062 | 1 | — | 0480-tools-1.js |
| unitDim | 35065 | 8 | — | 0480-tools-1.js |
| closedExpr | 35076 | 1 | — | 0480-tools-1.js |
| physValue | 35077 | 16 | — | 0480-tools-1.js |
| physParse | 35094 | 6 | — | 0480-tools-1.js |
| physAsk | 35113 | 1 | — | 0480-tools-1.js |
| physGate | 35115 | 21 | — | 0480-tools-1.js |
| physSolve | 35136 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35188 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35385 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35386 | 1 | — | 0480-tools-1.js |
| prRng | 35389 | 5 | — | 0480-tools-1.js |
| prGcd | 35394 | 1 | — | 0480-tools-1.js |
| prQ | 35395 | 1 | — | 0480-tools-1.js |
| prQtext | 35396 | 1 | — | 0480-tools-1.js |
| prPoly | 35399 | 9 | — | 0480-tools-1.js |
| prMake | 35409 | 75 | — | 0480-tools-1.js |
| prSteps | 35485 | 1 | — | 0480-tools-1.js |
| prAsk | 35486 | 6 | — | 0480-tools-1.js |
| prAnswer | 35493 | 8 | — | 0480-tools-1.js |
| prParts | 35502 | 7 | — | 0480-tools-1.js |
| prJudge | 35510 | 23 | — | 0480-tools-1.js |
| prHint | 35534 | 11 | — | 0480-tools-1.js |
| prRedo | 35545 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35546 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35547 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35551 | 2 | — | 0480-tools-1.js |
| prIsIT | 35553 | 1 | — | 0480-tools-1.js |
| prSub | 35554 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35555 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35556 | 76 | — | 0480-tools-1.js |
| prAskIT | 35632 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35658 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35670 | 18 | — | 0480-tools-1.js |
| prHintIT | 35689 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35717 | 32 | — | 0480-tools-1.js |
| itGoName | 35865 | 6 | — | 0490-tools-2.js |
| itGo | 35871 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35876 | 23 | — | 0490-tools-2.js |
| openITIndex | 35899 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35913 | 13 | — | 0490-tools-2.js |
| prPrint | 35926 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35936 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36046 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36130 | 1 | — | 0490-tools-2.js |
| cardOf | 36139 | 1 | — | 0490-tools-2.js |
| levelName | 36140 | 1 | — | 0490-tools-2.js |
| openLearn | 36141 | 31 | — | 0490-tools-2.js |
| cardGraph | 36173 | 37 | — | 0490-tools-2.js |
| cardExample | 36214 | 18 | — | 0490-tools-2.js |
| cardSection | 36232 | 1 | — | 0490-tools-2.js |
| symLearned | 36249 | 1 | — | 0490-tools-2.js |
| symDictInto | 36250 | 25 | — | 0490-tools-2.js |
| symExample | 36279 | 7 | — | 0490-tools-2.js |
| symSlider | 36287 | 28 | — | 0490-tools-2.js |
| openSymCard | 36316 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36343 | 33 | — | 0490-tools-2.js |
| openCard | 36377 | 34 | — | 0490-tools-2.js |
| autoArgs | 36412 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36413 | 27 | — | 0490-tools-2.js |
| keyWhere | 36444 | 8 | — | 0490-tools-2.js |
| howShown | 36452 | 1 | — | 0490-tools-2.js |
| howGo | 36453 | 1 | — | 0490-tools-2.js |
| howRow | 36454 | 9 | — | 0490-tools-2.js |
| cardForLine | 36464 | 24 | — | 0490-tools-2.js |
| cardKeys | 36489 | 1 | — | 0490-tools-2.js |
| cardHow | 36494 | 7 | — | 0490-tools-2.js |
| lsE | 36502 | 1 | — | 0490-tools-2.js |
| lsS | 36503 | 1 | — | 0490-tools-2.js |
| ownText | 36505 | 1 | — | 0490-tools-2.js |
| lessonFill | 36516 | 10 | — | 0490-tools-2.js |
| prHow | 36528 | 1 | — | 0490-tools-2.js |
| unitSheet | 36531 | 10 | — | 0490-tools-2.js |
| newestLine | 36544 | 1 | — | 0490-tools-2.js |
| openToolId | 36545 | 1 | — | 0490-tools-2.js |
| open3dTry | 36553 | 7 | — | 0490-tools-2.js |
| needLine | 36560 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36561 | 36 | — | 0490-tools-2.js |
| openAppCard | 36597 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36616 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36621 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36629 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36641 | 8 | — | 0500-lists.js |
| openLists | 36649 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36673 | 2 | — | 0510-result-actions.js |
| copyActs | 36675 | 1 | — | 0510-result-actions.js |
| valueSheet | 36676 | 6 | — | 0510-result-actions.js |
| resultSheet | 36690 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36703 | 7 | — | 0510-result-actions.js |
| keepResult | 36718 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36728 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36904 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37112 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37154 | 1 | — | 0520-settings.js |
| updateChips | 37155 | 12 | — | 0520-settings.js |
| fitBar | 37175 | 6 | — | 0520-settings.js |
| fitEntry | 37200 | 28 | — | 0520-settings.js |
| fieldInSight | 37230 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37240 | 10 | — | 0520-settings.js |
| precisionOther | 37251 | 6 | — | 0520-settings.js |
| cycle | 37257 | 7 | — | 0520-settings.js |
| quickNow | 37268 | 1 | — | 0520-settings.js |
| quickSheet | 37269 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37291 | 6 | — | 0520-settings.js |
| saveSettings | 37302 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37320 | 5 | — | 0530-about.js |
| shareApp | 37326 | 6 | — | 0530-about.js |
| sendFeedback | 37334 | 9 | — | 0530-about.js |
| openAbout | 37343 | 53 | — | 0530-about.js |
| loadLicenses | 37397 | 10 | — | 0530-about.js |
| openLicenses | 37407 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37436 | 1 | — | 0540-pro.js |
| proPrompt | 37442 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37479 | 5 | — | 0540-pro.js |
| openTerms | 37487 | 1 | — | 0540-pro.js |
| cautionLine | 37493 | 4 | — | 0540-pro.js |
| joinSentences | 37498 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37503 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37515 | 1 | — | 0540-pro.js |
| PRO_LINE | 37517 | 24 | — | 0540-pro.js |
| PRO_INFO | 37542 | 32 | — | 0540-pro.js |
| proFeatures | 37578 | 7 | — | 0540-pro.js |
| proIco | 37608 | 6 | — | 0540-pro.js |
| freeFeatures | 37615 | 6 | — | 0540-pro.js |
| openPro | 37621 | 7 | — | 0540-pro.js |
| proStrip | 37632 | 18 | — | 0540-pro.js |
| fillPro | 37650 | 78 | — | 0540-pro.js |
| buyPro | 37728 | 4 | — | 0540-pro.js |
| restorePro | 37732 | 5 | — | 0540-pro.js |
| proChanged | 37738 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37754 | 30 | — | 0550-export.js |
| plainNumber | 37789 | 4 | — | 0550-export.js |
| clearHistImport | 37801 | 4 | histImport | 0550-export.js |
| importHistory | 37805 | 6 | histImport | 0550-export.js |
| csvContext | 37826 | 6 | — | 0550-export.js |
| readContext | 37832 | 13 | — | 0550-export.js |
| mapSnapshot | 37845 | 1 | — | 0550-export.js |
| fitFormOk | 37850 | 1 | — | 0550-export.js |
| histArith | 37851 | 1 | — | 0550-export.js |
| histValueOk | 37852 | 1 | — | 0550-export.js |
| saysExact | 37855 | 1 | — | 0550-export.js |
| keptValueOk | 37856 | 1 | — | 0550-export.js |
| histDec | 37864 | 1 | — | 0550-export.js |
| histKindCell | 37872 | 1 | — | 0550-export.js |
| histValueCell | 37880 | 1 | — | 0550-export.js |
| histSolFits | 37883 | 9 | — | 0550-export.js |
| histValueFits | 37895 | 21 | — | 0550-export.js |
| histToolFromFile | 37920 | 15 | — | 0550-export.js |
| exprForm | 37939 | 1 | — | 0550-export.js |
| histKeyExpr | 37940 | 1 | — | 0550-export.js |
| histFromComma | 37942 | 7 | — | 0550-export.js |
| histFromFile | 37953 | 6 | — | 0550-export.js |
| histExprFromFile | 37962 | 4 | — | 0550-export.js |
| histMinute | 37968 | 1 | — | 0550-export.js |
| histFileSame | 37981 | 23 | — | 0550-export.js |
| histAnswerKey | 38007 | 6 | — | 0550-export.js |
| histSameLine | 38016 | 2 | — | 0550-export.js |
| renumberRead | 38022 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38037 | 6 | — | 0550-export.js |
| parseHistoryFile | 38044 | 98 | — | 0550-export.js |
| histCsvKey | 38167 | 1 | — | 0550-export.js |
| readHistoryFile | 38176 | 85 | histPinned | 0550-export.js |
| historyFileText | 38265 | 1 | — | 0550-export.js |
| exportHistory | 38268 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38292 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38297 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38305 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38315 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38321 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38330 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38348 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38378 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38401 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38413 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38424 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38462 | 7 | — | 0570-back-pause.js |
| resetKeys | 38473 | 5 | — | 0570-back-pause.js |
| resetSheet | 38478 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38503 | 12 | — | 0570-back-pause.js |
| undoReady | 38517 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38521 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38523 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38526 | 7 | — | 0570-back-pause.js |
| resetAll | 38533 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38563 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38572 | 23 | — | 0570-back-pause.js |
| defsOf | 38595 | 1 | — | 0570-back-pause.js |
| namesGone | 38597 | 10 | — | 0570-back-pause.js |
| putBackLater | 38610 | 7 | — | 0570-back-pause.js |
| lostSheet | 38619 | 10 | — | 0570-back-pause.js |
| resetUndo | 38629 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38690 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38699 | 4 | — | 0570-back-pause.js |
| plainObj | 38703 | 1 | — | 0570-back-pause.js |
| keptInner | 38705 | 1 | — | 0570-back-pause.js |
| nameOk | 38707 | 1 | — | 0570-back-pause.js |
| textOk | 38708 | 1 | — | 0570-back-pause.js |
| defVarOk | 38709 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38710 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38713 | 2 | — | 0570-back-pause.js |
| backupValue | 38716 | 57 | — | 0570-back-pause.js |
| backupCheck | 38776 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38825 | 4 | — | 0570-back-pause.js |
| utf8Size | 38850 | 10 | — | 0570-back-pause.js |
| megabytes | 38860 | 1 | — | 0570-back-pause.js |
| groupedInt | 38861 | 1 | — | 0570-back-pause.js |
| backupOver | 38863 | 35 | — | 0570-back-pause.js |
| backupData | 38899 | 24 | — | 0570-back-pause.js |
| backupExport | 38923 | 31 | — | 0570-back-pause.js |
| backupSaved | 38955 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38969 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38987 | 13 | — | 0570-back-pause.js |
| backupArrived | 39001 | 7 | — | 0570-back-pause.js |
| backupSheet | 39009 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39039 | 1 | — | 0570-back-pause.js |
| defineEach | 39041 | 13 | — | 0570-back-pause.js |
| backupApply | 39054 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39105 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39106 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39139 | 3 | — | 0580-boot.js |
| activeSkin | 39142 | 1 | — | 0580-boot.js |
| skinFace | 39144 | 6 | — | 0580-boot.js |
| openSettingAt | 39151 | 8 | — | 0580-boot.js |
| openThemes | 39160 | 5 | — | 0580-boot.js |
| closeSkinTip | 39170 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39171 | 21 | skinTip | 0580-boot.js |
| tellBars | 39195 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39205 | 7 | — | 0580-boot.js |
| addKeyHint | 39213 | 4 | — | 0580-boot.js |
| syncKeyHints | 39217 | 6 | — | 0580-boot.js |
| fitKeyHints | 39225 | 13 | — | 0580-boot.js |
| applyTheme | 39239 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39270 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39295 | 19 | — | 0580-boot.js |
| chooseLanguage | 39317 | 5 | — | 0580-boot.js |
| langAutoLabel | 39323 | 5 | — | 0580-boot.js |
| langAutoNote | 39328 | 1 | — | 0580-boot.js |
| setLanguage | 39329 | 25 | — | 0580-boot.js |
| laterScript | 39382 | 23 | — | 0580-boot.js |
| holdTaps | 39407 | 18 | — | 0580-boot.js |
| readKatex | 39426 | 19 | — | 0580-boot.js |
| afterStart | 39446 | 1 | — | 0580-boot.js |
| boot | 39447 | 33 | — | 0580-boot.js |
| startEngine | 39482 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39484 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39529 | 7 | — | 0580-boot.js |
