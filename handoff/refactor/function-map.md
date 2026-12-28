# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,470、ページの関数の一番上の関数 1,811、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24859 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33049 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32067 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26279 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5829 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33972 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24603 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27734 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29870 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14929 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36830 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18311 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26949 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23688 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9809 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20994 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35121 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22681 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21766 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18534 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12333 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23480 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31660 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28163 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19098 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34816 | 146 | tools | 0480-tools-1.js |
| revShells | 17790 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18054 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5125 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15633 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12503 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1922 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2917 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1743 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11551 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1929 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2422 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28344 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8924 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2884 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28457 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31939 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1926 | 58 | 2 | keepLine, releaseKept |
| histSel | 1903 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1931 | 8 | 2 | liveCell, liveCellOff |
| page | 2213 | 8 | 2 | setPage, settingsChanged |
| sugData | 13671 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1905 | 5 | 2 | memAdd, memOp |
| backupTip | 39030 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1903 | 4 | 2 | closeNews, showNews |
| fromBand | 1932 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5751 | 4 | 2 | commit, commitWork |
| stopping | 5751 | 4 | 2 | commit, commitWork |
| ansLater | 581 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39095 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1903 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1931 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2002 | 2 | 2 | autoFold, foldKeys |
| refitT | 896 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 980 | 1 | 2 | openSettings, saveSettings |
| livePending | 1930 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3663 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5751 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12992 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13671 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37724 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38338 | 1 | 2 | fileSaved, saveText |
| S | 945 | 81 | 1 | openSettings |
| NF | 1012 | 46 | 1 | applyNumFmt |
| commaMode | 1012 | 30 | 1 | applyNumFmt |
| engineReady | 3663 | 12 | 1 | startEngine |
| ansNos | 1761 | 10 | 1 | setAnsNos |
| PRO | 1301 | 6 | 1 | proChanged |
| dualKeys | 2422 | 6 | 1 | applyDualKeys |
| keysFolded | 2466 | 6 | 1 | foldKeys |
| rpnKeys | 2377 | 5 | 1 | buildKeypad |
| histTouching | 1945 | 4 | 1 | histTouchEnd |
| digitsSeen | 29286 | 4 | 1 | digitsMark |
| histReveal | 1935 | 3 | 1 | revealHistLine |
| pinch | 2062 | 3 | 1 | bindPinch |
| engineName | 37236 | 3 | 1 | startEngine |
| ansFromPage | 591 | 2 | 1 | setAnsFromPage |
| liveRes | 1930 | 2 | 1 | showPreview |
| progEl | 2594 | 2 | 1 | progBand |
| rpnEl | 2794 | 2 | 1 | rpnPaint |
| previewTimer | 3663 | 2 | 1 | exprChanged |
| busyTimer | 5751 | 2 | 1 | commitWork |
| flashTimer | 6122 | 2 | 1 | flashRecorded |
| iRad | 16044 | 2 | 1 | computeCurveSolid |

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
| setAnsFromPage | 597 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 874 | 1 | — | 0040-settings.js |
| clampText | 875 | 1 | — | 0040-settings.js |
| textFactor | 876 | 1 | — | 0040-settings.js |
| textScale | 877 | 1 | — | 0040-settings.js |
| histScale | 878 | 1 | — | 0040-settings.js |
| wrapMode | 886 | 1 | — | 0040-settings.js |
| wrapChars | 887 | 1 | — | 0040-settings.js |
| applyWrap | 888 | 5 | — | 0040-settings.js |
| applyTextSize | 897 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 913 | 5 | refitT | 0040-settings.js |
| setTextFactor | 920 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 994 | 4 | — | 0050-number-format.js |
| localeFormat | 1001 | 11 | — | 0050-number-format.js |
| groupLike | 1019 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1034 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1074 | 14 | — | 0050-number-format.js |
| isDigit | 1088 | 1 | — | 0050-number-format.js |
| dotInComma | 1090 | 1 | — | 0050-number-format.js |
| ungroupDots | 1096 | 5 | — | 0050-number-format.js |
| unApart | 1104 | 1 | — | 0050-number-format.js |
| toInternal | 1105 | 12 | — | 0050-number-format.js |
| basedPoint | 1118 | 1 | — | 0050-number-format.js |
| toDisplay | 1123 | 1 | — | 0050-number-format.js |
| answerDisplay | 1125 | 1 | — | 0050-number-format.js |
| withSigns | 1126 | 7 | — | 0050-number-format.js |
| displayed | 1133 | 8 | — | 0050-number-format.js |
| mathSource | 1158 | 13 | — | 0050-number-format.js |
| commaMath | 1172 | 17 | — | 0050-number-format.js |
| decSign | 1190 | 1 | — | 0050-number-format.js |
| digitSpaces | 1202 | 27 | — | 0050-number-format.js |
| groupedRun | 1232 | 11 | — | 0050-number-format.js |
| barsProblem | 1246 | 5 | — | 0050-number-format.js |
| formatProblem | 1252 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1302 | 8 | — | 0060-pro.js |
| proOffered | 1310 | 1 | — | 0060-pro.js |
| hasPro | 1311 | 1 | — | 0060-pro.js |
| proGate | 1382 | 6 | — | 0060-pro.js |
| maxPrecision | 1388 | 1 | — | 0060-pro.js |
| try3dLeft | 1398 | 4 | — | 0060-pro.js |
| can3d | 1402 | 1 | — | 0060-pro.js |
| may3d | 1404 | 1 | — | 0060-pro.js |
| open3dOk | 1406 | 6 | — | 0060-pro.js |
| startTry3d | 1412 | 6 | — | 0060-pro.js |
| endTry3d | 1419 | 7 | — | 0060-pro.js |
| showTry3d | 1426 | 1 | — | 0060-pro.js |
| trycadLeft | 1431 | 1 | — | 0060-pro.js |
| trycadMark | 1435 | 1 | — | 0060-pro.js |
| trycadWasOn | 1436 | 1 | — | 0060-pro.js |
| cadOk | 1437 | 12 | — | 0060-pro.js |
| endTrycad | 1449 | 6 | — | 0060-pro.js |
| left3d | 1457 | 6 | — | 0060-pro.js |
| reviewApi | 1487 | 4 | — | 0060-pro.js |
| reviewRec | 1491 | 1 | — | 0060-pro.js |
| installTime | 1499 | 6 | — | 0060-pro.js |
| reviewWhy | 1506 | 22 | — | 0060-pro.js |
| reviewMoment | 1529 | 6 | — | 0060-pro.js |
| askReview | 1535 | 6 | — | 0060-pro.js |
| reviewNote | 1541 | 1 | — | 0060-pro.js |
| noteUse | 1547 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1552 | 9 | — | 0060-pro.js |
| reviewDone | 1562 | 7 | — | 0060-pro.js |
| decimalsOnly | 1576 | 1 | — | 0060-pro.js |
| withFraction | 1578 | 1 | — | 0060-pro.js |
| optsFor | 1579 | 4 | — | 0060-pro.js |
| addNotes | 1586 | 4 | — | 0060-pro.js |
| exactBeside | 1593 | 4 | — | 0060-pro.js |
| plainerForms | 1597 | 19 | — | 0060-pro.js |
| engineOpts | 1616 | 7 | — | 0060-pro.js |
| timeLimit | 1648 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1666 | 14 | — | 0070-history.js |
| histLineCheck | 1708 | 16 | — | 0070-history.js |
| validAnsNo | 1724 | 1 | — | 0070-history.js |
| histNoOf | 1742 | 1 | — | 0070-history.js |
| numberLines | 1745 | 6 | histNo | 0070-history.js |
| ansSkip | 1760 | 1 | — | 0070-history.js |
| setAnsNos | 1769 | 4 | ansNos | 0070-history.js |
| ansOf | 1775 | 13 | — | 0070-history.js |
| ansFollowHistory | 1790 | 9 | — | 0070-history.js |
| ansOfNow | 1800 | 7 | — | 0070-history.js |
| keepAsAns | 1809 | 15 | — | 0070-history.js |
| ansAgain | 1824 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1847 | 6 | — | 0070-history.js |
| ansNowAt | 1854 | 6 | — | 0070-history.js |
| toAsk | 1875 | 1 | — | 0070-history.js |
| askUses | 1876 | 16 | — | 0070-history.js |
| saveHistoryNow | 1893 | 1 | — | 0070-history.js |
| trimHistory | 1896 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1956 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1962 | 1 | — | 0080-elements-1.js |
| histUser | 1963 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1964 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1990 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2005 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2016 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2038 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2044 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2063 | 1 | — | 0080-elements-1.js |
| pinchApply | 2066 | 9 | — | 0080-elements-1.js |
| freezeLong | 2079 | 9 | — | 0080-elements-1.js |
| thawLong | 2088 | 1 | — | 0080-elements-1.js |
| bindPinch | 2089 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2199 | 1 | — | 0080-elements-1.js |
| makeKey | 2238 | 46 | — | 0080-elements-1.js |
| bindPress | 2287 | 25 | — | 0080-elements-1.js |
| openVarPop | 2315 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2327 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2333 | 1 | — | 0080-elements-1.js |
| symPage | 2337 | 23 | — | 0080-elements-1.js |
| symFields | 2361 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2378 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2424 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2447 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2448 | 12 | — | 0080-elements-1.js |
| foldKeys | 2467 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2483 | 35 | — | 0080-elements-1.js |
| setPage | 2518 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2531 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2544 | 9 | — | 0080-elements-1.js |
| progOn | 2564 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2565 | 4 | — | 0080-elements-1.js |
| progType | 2570 | 7 | — | 0080-elements-1.js |
| progInt | 2578 | 5 | — | 0080-elements-1.js |
| progParts | 2583 | 11 | — | 0080-elements-1.js |
| progBand | 2595 | 10 | progEl | 0080-elements-1.js |
| progSave | 2605 | 1 | — | 0080-elements-1.js |
| rpnClean | 2621 | 10 | — | 0080-elements-1.js |
| rpnItem | 2632 | 8 | — | 0080-elements-1.js |
| rpnLine | 2641 | 1 | — | 0080-elements-1.js |
| rpnFill | 2643 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2650 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2657 | 1 | — | 0080-elements-1.js |
| rpnSave | 2659 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2660 | 1 | — | 0080-elements-1.js |
| rpnKey | 2664 | 7 | — | 0080-elements-1.js |
| rpnArg | 2674 | 14 | — | 0080-elements-1.js |
| rpnWork | 2691 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2701 | 1 | — | 0080-elements-1.js |
| rpnTake | 2702 | 16 | — | 0080-elements-1.js |
| rpnOp | 2718 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2743 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2754 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2765 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2771 | 7 | — | 0080-elements-1.js |
| rpnShown | 2782 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2795 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2824 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2827 | 6 | — | 0080-elements-1.js |
| progRefresh | 2834 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2839 | 37 | — | 0080-elements-1.js |
| offerUndo | 2885 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2890 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2908 | 6 | — | 0080-elements-1.js |
| nfOpts | 2918 | 1 | — | 0080-elements-1.js |
| tgt | 2922 | 1 | — | 0080-elements-1.js |
| boxed | 2922 | 1 | — | 0080-elements-1.js |
| targetChanged | 2925 | 1 | — | 0080-elements-1.js |
| boxSelected | 2927 | 1 | — | 0080-elements-1.js |
| stepOver | 2929 | 1 | — | 0080-elements-1.js |
| insert | 2930 | 34 | — | 0080-elements-1.js |
| naturalKey | 2969 | 17 | — | 0080-elements-1.js |
| naturalMove | 2988 | 11 | — | 0080-elements-1.js |
| mlOn | 3007 | 1 | — | 0080-elements-1.js |
| mlSetup | 3018 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3049 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3051 | 1 | — | 0080-elements-1.js |
| mlFromField | 3055 | 22 | — | 0080-elements-1.js |
| mlPlain | 3077 | 5 | — | 0080-elements-1.js |
| mlChanged | 3084 | 9 | — | 0080-elements-1.js |
| mlText | 3093 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3094 | 2 | — | 0080-elements-1.js |
| mlWords | 3097 | 5 | — | 0080-elements-1.js |
| mlInsert | 3103 | 14 | — | 0080-elements-1.js |
| mlAction | 3118 | 8 | — | 0080-elements-1.js |
| action | 3126 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3216 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3335 | 14 | — | 0080-elements-1.js |
| autosize | 3349 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3371 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3378 | 15 | — | 0080-elements-1.js |
| revealX | 3393 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3416 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3451 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3452 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3488 | 1 | — | 0086-key-modes.js |
| kmParen | 3490 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3496 | 5 | — | 0086-key-modes.js |
| kmBuild | 3501 | 12 | — | 0086-key-modes.js |
| firstModes | 3514 | 5 | — | 0086-key-modes.js |
| kmTitle | 3519 | 1 | — | 0086-key-modes.js |
| kmChoose | 3520 | 5 | — | 0086-key-modes.js |
| kmSet | 3525 | 4 | — | 0086-key-modes.js |
| kmSync | 3530 | 23 | — | 0086-key-modes.js |
| kmLeave | 3554 | 1 | — | 0086-key-modes.js |
| focusExpr | 3555 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3569 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3589 | 9 | — | 0090-elements-2.js |
| givenExpr | 3605 | 45 | — | 0090-elements-2.js |
| withPM | 3652 | 1 | — | 0090-elements-2.js |
| normalizeField | 3653 | 7 | — | 0090-elements-2.js |
| noteField | 3670 | 9 | — | 0090-elements-2.js |
| stepField | 3679 | 13 | — | 0090-elements-2.js |
| syncTyping | 3694 | 1 | — | 0090-elements-2.js |
| exprChanged | 3695 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3716 | 1 | — | 0090-elements-2.js |
| asRead | 3717 | 1 | — | 0090-elements-2.js |
| treeProblem | 3719 | 26 | — | 0090-elements-2.js |
| isOpen | 3746 | 1 | — | 0090-elements-2.js |
| updateMathView | 3750 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3783 | 9 | — | 0090-elements-2.js |
| mathMarks | 3795 | 9 | — | 0090-elements-2.js |
| naturalSource | 3810 | 8 | — | 0090-elements-2.js |
| revealAt | 3818 | 10 | — | 0090-elements-2.js |
| revealIn | 3829 | 5 | — | 0090-elements-2.js |
| inputNotes | 3880 | 72 | — | 0090-elements-2.js |
| withNotes | 3954 | 10 | — | 0090-elements-2.js |
| previewFor | 3966 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3991 | 9 | — | 0090-elements-2.js |
| previewRefs | 4003 | 9 | — | 0090-elements-2.js |
| stopPreview | 4014 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4015 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4054 | 17 | — | 0090-elements-2.js |
| resultOf | 4073 | 1 | — | 0090-elements-2.js |
| shownText | 4074 | 6 | — | 0090-elements-2.js |
| displayResult | 4080 | 7 | — | 0090-elements-2.js |
| typedAgain | 4091 | 5 | — | 0090-elements-2.js |
| copyResultText | 4096 | 5 | — | 0090-elements-2.js |
| latexOf | 4104 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4138 | 20 | — | 0090-elements-2.js |
| ungroupText | 4160 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4166 | 4 | — | 0090-elements-2.js |
| resultText | 4170 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4181 | 40 | — | 0090-elements-2.js |
| supText | 4234 | 1 | — | 0090-elements-2.js |
| topApprox | 4236 | 13 | — | 0090-elements-2.js |
| answerWords | 4252 | 6 | — | 0090-elements-2.js |
| resultLines | 4259 | 7 | — | 0090-elements-2.js |
| hasUnits | 4267 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4275 | 7 | — | 0090-elements-2.js |
| numberNodes | 4285 | 41 | — | 0090-elements-2.js |
| plainInto | 4327 | 14 | — | 0090-elements-2.js |
| groupText | 4347 | 14 | — | 0090-elements-2.js |
| mathWords | 4365 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4429 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4460 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4497 | 7 | — | 0090-elements-2.js |
| showResult | 4504 | 20 | — | 0090-elements-2.js |
| showReply | 4524 | 1 | — | 0090-elements-2.js |
| fitLines | 4527 | 34 | — | 0090-elements-2.js |
| isMathWord | 4564 | 1 | — | 0090-elements-2.js |
| mathResult | 4567 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4782 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4783 | 6 | — | 0090-elements-2.js |
| argName | 4869 | 8 | — | 0090-elements-2.js |
| argNames | 4877 | 1 | — | 0090-elements-2.js |
| kindText | 4878 | 7 | — | 0090-elements-2.js |
| localMessage | 4887 | 16 | — | 0090-elements-2.js |
| sayable | 4911 | 1 | — | 0090-elements-2.js |
| POLE | 4912 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4913 | 1 | — | 0090-elements-2.js |
| typedCall | 4915 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4919 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4930 | 1 | — | 0100-giac-1.js |
| casKind | 4934 | 4 | — | 0100-giac-1.js |
| lateReply | 4938 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4940 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4953 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4954 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4964 | 7 | — | 0100-giac-1.js |
| casHint | 4972 | 13 | — | 0100-giac-1.js |
| casLoad | 4988 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4992 | 9 | — | 0100-giac-1.js |
| casFailText | 5003 | 1 | — | 0100-giac-1.js |
| casPlain | 5010 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5011 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5016 | 6 | — | 0100-giac-1.js |
| casChecks | 5025 | 1 | — | 0100-giac-1.js |
| casSame | 5026 | 1 | — | 0100-giac-1.js |
| casClose | 5026 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5027 | 1 | — | 0100-giac-1.js |
| casCheck | 5027 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5034 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5064 | 21 | — | 0100-giac-1.js |
| casAngled | 5090 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5096 | 16 | — | 0100-giac-1.js |
| casSigned | 5115 | 9 | — | 0100-giac-1.js |
| casTry | 5125 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5273 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5296 | 65 | — | 0100-giac-1.js |
| whyNone | 5362 | 6 | — | 0100-giac-1.js |
| topArgs | 5369 | 10 | — | 0100-giac-1.js |
| orderNote | 5381 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5384 | 1 | — | 0100-giac-1.js |
| engineForm | 5385 | 1 | — | 0100-giac-1.js |
| exactAgain | 5396 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5407 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5445 | 15 | — | 0100-giac-1.js |
| quantityName | 5460 | 1 | — | 0100-giac-1.js |
| dimText | 5462 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5474 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5484 | 11 | — | 0100-giac-1.js |
| targetOf | 5496 | 19 | — | 0100-giac-1.js |
| dimSum | 5516 | 1 | — | 0100-giac-1.js |
| powersOf | 5517 | 1 | — | 0100-giac-1.js |
| sourceOf | 5519 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5538 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5539 | 1 | — | 0100-giac-1.js |
| otherKind | 5540 | 1 | — | 0100-giac-1.js |
| nearKind | 5543 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5601 | 25 | — | 0100-giac-1.js |
| showPreview | 5634 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5646 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5647 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5648 | 39 | — | 0100-giac-1.js |
| inchHint | 5690 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5704 | 1 | — | 0100-giac-1.js |
| symbolNote | 5707 | 21 | — | 0100-giac-1.js |
| inNote | 5729 | 4 | — | 0100-giac-1.js |
| inchNote | 5733 | 10 | — | 0100-giac-1.js |
| cutMessage | 5744 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5766 | 1 | — | 0100-giac-1.js |
| fieldStep | 5767 | 1 | — | 0100-giac-1.js |
| later | 5768 | 1 | — | 0100-giac-1.js |
| waits | 5769 | 1 | — | 0100-giac-1.js |
| commit | 5790 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5809 | 5 | — | 0100-giac-1.js |
| unanswered | 5816 | 7 | — | 0100-giac-1.js |
| exactCame | 5826 | 3 | — | 0100-giac-1.js |
| commitWork | 5829 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6114 | 1 | — | 0100-giac-1.js |
| keptStale | 6115 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6119 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6123 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6133 | 12 | — | 0100-giac-1.js |
| keepLine | 6145 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6186 | 20 | — | 0100-giac-1.js |
| releaseKept | 6208 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6240 | 1 | — | 0100-giac-1.js |
| keptCut | 6247 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6298 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6323 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6356 | 16 | — | 0100-giac-1.js |
| definitionKept | 6374 | 23 | — | 0100-giac-1.js |
| definitionMade | 6397 | 11 | — | 0100-giac-1.js |
| setInput | 6408 | 12 | — | 0100-giac-1.js |
| hasAns | 6426 | 1 | — | 0110-giac-2.js |
| ansResolved | 6427 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6448 | 7 | — | 0110-giac-2.js |
| announce | 6480 | 7 | — | 0110-giac-2.js |
| formBoxes | 6513 | 1 | — | 0110-giac-2.js |
| cfRow | 6515 | 1 | — | 0110-giac-2.js |
| cfCol | 6516 | 1 | — | 0110-giac-2.js |
| cfOp | 6517 | 1 | — | 0110-giac-2.js |
| cfBig | 6518 | 1 | — | 0110-giac-2.js |
| cfT | 6519 | 1 | — | 0110-giac-2.js |
| cfLbl | 6520 | 1 | — | 0110-giac-2.js |
| textWidth | 6620 | 1 | — | 0110-giac-2.js |
| cfTeX | 6622 | 1 | — | 0110-giac-2.js |
| renderTeX | 6623 | 4 | — | 0110-giac-2.js |
| scanBox | 6631 | 11 | — | 0110-giac-2.js |
| boxText | 6643 | 5 | — | 0110-giac-2.js |
| asUnknown | 6651 | 5 | — | 0110-giac-2.js |
| formUnknown | 6659 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6661 | 9 | — | 0110-giac-2.js |
| formVar | 6671 | 5 | — | 0110-giac-2.js |
| formValue | 6676 | 10 | — | 0110-giac-2.js |
| eqNames | 6687 | 4 | — | 0110-giac-2.js |
| countEq | 6691 | 1 | — | 0110-giac-2.js |
| formProblems | 6693 | 36 | — | 0110-giac-2.js |
| formMissing | 6730 | 9 | — | 0110-giac-2.js |
| openForm | 6740 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6863 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6925 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6949 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6999 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7003 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7038 | 7 | — | 0110-giac-2.js |
| showCellPos | 7045 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7050 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7079 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7089 | 1 | — | 0110-giac-2.js |
| buildEquations | 7090 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7124 | 2 | — | 0110-giac-2.js |
| removeEquation | 7126 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7137 | 6 | — | 0110-giac-2.js |
| eqSide | 7144 | 5 | — | 0110-giac-2.js |
| solveExpr | 7149 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7163 | 4 | — | 0110-giac-2.js |
| closeForm | 7167 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7179 | 4 | — | 0110-giac-2.js |
| focusBox | 7186 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7195 | 11 | — | 0110-giac-2.js |
| formEnter | 7209 | 17 | — | 0110-giac-2.js |
| formChanged | 7226 | 68 | — | 0110-giac-2.js |
| revealResult | 7298 | 14 | — | 0110-giac-2.js |
| formInsert | 7313 | 17 | — | 0110-giac-2.js |
| formCalculate | 7330 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7363 | 8 | — | 0110-giac-2.js |
| formRestore | 7371 | 8 | — | 0110-giac-2.js |
| formRemember | 7380 | 19 | — | 0110-giac-2.js |
| keepDraft | 7402 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7407 | 5 | — | 0110-giac-2.js |
| formStep | 7413 | 14 | — | 0110-giac-2.js |
| formClear | 7427 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7438 | 23 | — | 0110-giac-2.js |
| matrixCells | 7462 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7472 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7485 | 8 | — | 0110-giac-2.js |
| tableIn | 7502 | 18 | — | 0110-giac-2.js |
| splitRow | 7520 | 1 | — | 0110-giac-2.js |
| pasteValue | 7536 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7544 | 10 | — | 0110-giac-2.js |
| pastedValues | 7555 | 7 | — | 0110-giac-2.js |
| pastedCells | 7563 | 8 | — | 0110-giac-2.js |
| pasteText | 7573 | 6 | — | 0110-giac-2.js |
| clipApi | 7582 | 1 | — | 0110-giac-2.js |
| clipShow | 7585 | 4 | — | 0110-giac-2.js |
| clipLook | 7589 | 8 | — | 0110-giac-2.js |
| clipPaste | 7597 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7610 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7679 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7688 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7717 | 27 | — | 0110-giac-2.js |
| parseBlock | 7745 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7759 | 21 | — | 0110-giac-2.js |
| formPaste | 7780 | 28 | — | 0110-giac-2.js |
| splitTop | 7810 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7821 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7864 | 9 | — | 0110-giac-2.js |
| hasX | 7879 | 1 | — | 0110-giac-2.js |
| r6 | 7880 | 1 | — | 0110-giac-2.js |
| eqVars | 7881 | 4 | — | 0110-giac-2.js |
| formGraphable | 7885 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7905 | 12 | — | 0110-giac-2.js |
| around | 7917 | 1 | — | 0110-giac-2.js |
| pairText | 7919 | 1 | — | 0110-giac-2.js |
| formGraph | 7920 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8004 | 11 | — | 0120-giac-3.js |
| plotSystem | 8016 | 15 | — | 0120-giac-3.js |
| matrixRows | 8042 | 15 | — | 0120-giac-3.js |
| graphRoute | 8057 | 39 | — | 0120-giac-3.js |
| graphOf | 8096 | 23 | — | 0120-giac-3.js |
| graphLabel | 8120 | 2 | — | 0120-giac-3.js |
| plottable | 8127 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8136 | 1 | — | 0120-giac-3.js |
| beforeClose | 8138 | 4 | — | 0120-giac-3.js |
| selectBox | 8144 | 17 | — | 0120-giac-3.js |
| firstPart | 8163 | 1 | — | 0120-giac-3.js |
| referenceParts | 8177 | 1 | — | 0120-giac-3.js |
| referenceText | 8178 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8179 | 1 | — | 0120-giac-3.js |
| lineRefs | 8181 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8182 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8209 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8231 | 1 | — | 0120-giac-3.js |
| asValue | 8234 | 1 | — | 0120-giac-3.js |
| refsPut | 8236 | 23 | — | 0120-giac-3.js |
| putAns | 8265 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8276 | 1 | — | 0120-giac-3.js |
| isOwnName | 8287 | 1 | — | 0120-giac-3.js |
| ansApart | 8288 | 1 | — | 0120-giac-3.js |
| ansFixed | 8289 | 12 | — | 0120-giac-3.js |
| ansNot | 8301 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8315 | 1 | — | 0120-giac-3.js |
| hasConstant | 8348 | 4 | — | 0120-giac-3.js |
| rowValue | 8353 | 9 | — | 0120-giac-3.js |
| wrapValue | 8367 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8370 | 7 | — | 0120-giac-3.js |
| roundHowText | 8378 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8384 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8390 | 1 | — | 0120-giac-3.js |
| sureZeros | 8395 | 6 | — | 0120-giac-3.js |
| endsOf | 8402 | 4 | — | 0120-giac-3.js |
| farFrom | 8407 | 8 | — | 0120-giac-3.js |
| halfUlp | 8416 | 1 | — | 0120-giac-3.js |
| keptValue | 8424 | 11 | — | 0120-giac-3.js |
| applyUnc | 8437 | 1 | — | 0120-giac-3.js |
| settlePM | 8442 | 1 | — | 0120-giac-3.js |
| settleUnc | 8447 | 24 | — | 0120-giac-3.js |
| pmRight | 8488 | 1 | — | 0120-giac-3.js |
| lossKind | 8489 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8504 | 1 | — | 0120-giac-3.js |
| lossFound | 8508 | 18 | — | 0120-giac-3.js |
| settleLoss | 8528 | 35 | — | 0120-giac-3.js |
| lossPreview | 8565 | 6 | — | 0120-giac-3.js |
| decParts | 8573 | 1 | — | 0120-giac-3.js |
| sigDigits | 8575 | 1 | — | 0120-giac-3.js |
| roundSig | 8577 | 1 | — | 0120-giac-3.js |
| decAgree | 8579 | 1 | — | 0120-giac-3.js |
| curPrecision | 8581 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8585 | 1 | — | 0120-giac-3.js |
| ansBack | 8601 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8619 | 1 | — | 0120-giac-3.js |
| bigGet | 8625 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8628 | 1 | — | 0120-giac-3.js |
| bigTried | 8629 | 1 | — | 0120-giac-3.js |
| hpGet | 8630 | 1 | — | 0120-giac-3.js |
| selUnc | 8634 | 5 | — | 0120-giac-3.js |
| lineUsable | 8640 | 1 | — | 0120-giac-3.js |
| refApprox | 8642 | 7 | — | 0120-giac-3.js |
| refineRefs | 8653 | 36 | — | 0120-giac-3.js |
| askExact | 8699 | 8 | — | 0120-giac-3.js |
| askValue | 8707 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8723 | 23 | — | 0120-giac-3.js |
| knowSure | 8748 | 26 | — | 0120-giac-3.js |
| sureRefs | 8775 | 6 | — | 0120-giac-3.js |
| lineAgain | 8786 | 1 | — | 0120-giac-3.js |
| ungrouped | 8787 | 1 | — | 0120-giac-3.js |
| bigExact | 8788 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8829 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8841 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8847 | 4 | — | 0120-giac-3.js |
| insertResult | 8852 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8891 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8900 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8902 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8908 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8909 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8917 | 1 | — | 0120-giac-3.js |
| renderHistory | 8925 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8964 | 4 | — | 0120-giac-3.js |
| drawOlder | 8968 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8983 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8987 | 12 | — | 0120-giac-3.js |
| historyItem | 9000 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9063 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9089 | 16 | — | 0120-giac-3.js |
| oneItems | 9112 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9113 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9114 | 11 | — | 0120-giac-3.js |
| oneLines | 9125 | 14 | — | 0120-giac-3.js |
| edgeFade | 9141 | 6 | — | 0120-giac-3.js |
| fadeSel | 9151 | 1 | — | 0120-giac-3.js |
| fadesIn | 9152 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9165 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9177 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9208 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9260 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9261 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9269 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9304 | 1 | — | 0120-giac-3.js |
| historyMenu | 9305 | 93 | — | 0120-giac-3.js |
| functionOfX | 9401 | 8 | — | 0120-giac-3.js |
| outerParens | 9410 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9429 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9488 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9498 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9508 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9521 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9526 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9538 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9540 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9553 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9556 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9576 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9582 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9583 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9590 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9620 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9621 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9625 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9643 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9761 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9809 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10000 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10062 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10097 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10118 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11232 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11246 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11249 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11255 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11256 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11273 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11277 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11278 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11290 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11300 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11362 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11402 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11535 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11577 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11584 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11585 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11597 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11598 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11599 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11600 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11606 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11632 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11646 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11653 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11669 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11738 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11780 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11789 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11798 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11807 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11817 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11833 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11841 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11847 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11863 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11868 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11880 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11881 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11883 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11886 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11892 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11905 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11906 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11908 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11915 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11936 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11947 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11958 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11979 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11989 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11999 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12006 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12014 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12015 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12064 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12068 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12078 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12127 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12145 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12146 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12147 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12148 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12151 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12156 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12163 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12166 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12179 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12181 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12192 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12200 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12228 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12230 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12244 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12260 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12294 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12308 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12315 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12316 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12328 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12333 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12495 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12505 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12523 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12532 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12553 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12559 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12580 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12586 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12596 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12611 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12643 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12648 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12687 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12717 | 4 | — | 0150-a-line-of-the.js |
| layers | 12721 | 17 | — | 0150-a-line-of-the.js |
| panel | 12740 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12785 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12860 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12868 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12885 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12936 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12966 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12993 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12998 | 14 | — | 0160-examples.js |
| runStarter | 13012 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13022 | 1 | — | 0160-examples.js |
| useExample | 13164 | 4 | — | 0160-examples.js |
| openExamples | 13168 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13204 | 8 | — | 0170-catalogs.js |
| readCatalog | 13219 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13285 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13293 | 7 | — | 0170-catalogs.js |
| catName | 13341 | 1 | — | 0170-catalogs.js |
| openCatalog | 13511 | 67 | — | 0170-catalogs.js |
| localName | 13583 | 8 | — | 0170-catalogs.js |
| catalogRow | 13591 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13631 | 6 | — | 0170-catalogs.js |
| argSep | 13639 | 1 | — | 0170-catalogs.js |
| syntaxText | 13640 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13651 | 4 | — | 0170-catalogs.js |
| useItem | 13655 | 5 | — | 0170-catalogs.js |
| unitText | 13698 | 5 | — | 0170-catalogs.js |
| loadSugData | 13703 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13710 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13738 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13754 | 15 | — | 0170-catalogs.js |
| unitsIn | 13771 | 14 | — | 0170-catalogs.js |
| unitNote | 13785 | 1 | — | 0170-catalogs.js |
| conversionChips | 13823 | 13 | — | 0170-catalogs.js |
| nameChips | 13838 | 40 | — | 0170-catalogs.js |
| unitCategory | 13879 | 4 | — | 0170-catalogs.js |
| showSuggest | 13883 | 11 | — | 0170-catalogs.js |
| applySuggest | 13895 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13922 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13964 | 62 | — | 0170-catalogs.js |
| argContext | 14032 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14050 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14087 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14119 | 1 | — | 0180-plot.js |
| topParts | 14121 | 12 | — | 0180-plot.js |
| topEquals | 14134 | 9 | — | 0180-plot.js |
| polarText | 14144 | 1 | — | 0180-plot.js |
| lineItems | 14146 | 28 | — | 0180-plot.js |
| equal2dKey | 14178 | 1 | — | 0180-plot.js |
| equal2dFor | 14179 | 9 | — | 0180-plot.js |
| plotItems | 14188 | 7 | — | 0180-plot.js |
| itemDefines | 14198 | 1 | — | 0180-plot.js |
| boxKind | 14213 | 1 | — | 0180-plot.js |
| tRange | 14215 | 1 | — | 0180-plot.js |
| sampleCurve | 14217 | 28 | — | 0180-plot.js |
| marchCells | 14247 | 48 | — | 0180-plot.js |
| gridAxis | 14295 | 1 | — | 0180-plot.js |
| computeImplicit | 14297 | 50 | — | 0180-plot.js |
| implicitWindow | 14348 | 8 | — | 0180-plot.js |
| shownExpr | 14359 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14371 | 1 | — | 0190-sliders.js |
| fkLetters | 14374 | 4 | — | 0190-sliders.js |
| sliderLetters | 14378 | 10 | — | 0190-sliders.js |
| withSliders | 14389 | 4 | — | 0190-sliders.js |
| sliderOf | 14396 | 9 | — | 0190-sliders.js |
| sliderSet | 14405 | 5 | — | 0190-sliders.js |
| sliderValues | 14410 | 5 | — | 0190-sliders.js |
| sliderShown | 14415 | 1 | — | 0190-sliders.js |
| sliderBox | 14418 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14546 | 22 | — | 0190-sliders.js |
| sliderGif | 14570 | 39 | — | 0190-sliders.js |
| frameWithBand | 14610 | 12 | — | 0190-sliders.js |
| closedCurve | 14624 | 6 | — | 0190-sliders.js |
| selfCrossings | 14636 | 35 | — | 0190-sliders.js |
| crossesItself | 14671 | 40 | — | 0190-sliders.js |
| polarCover | 14720 | 42 | — | 0190-sliders.js |
| overlapShare | 14762 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14802 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14833 | 1 | — | 0190-sliders.js |
| curveValue | 14834 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14855 | 23 | — | 0190-sliders.js |
| computeCurves | 14878 | 12 | — | 0190-sliders.js |
| curvesBox | 14891 | 8 | — | 0190-sliders.js |
| drawCurves | 14899 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14919 | 10 | — | 0190-sliders.js |
| openPlot | 14929 | 213 | — | 0190-sliders.js |
| openPlotWith | 15150 | 30 | — | 0190-sliders.js |
| askEngine | 15185 | 4 | — | 0190-sliders.js |
| askNumber | 15194 | 4 | — | 0190-sliders.js |
| askText | 15200 | 1 | — | 0190-sliders.js |
| withoutC | 15204 | 8 | — | 0190-sliders.js |
| applyPending | 15213 | 45 | — | 0190-sliders.js |
| compute | 15258 | 98 | — | 0190-sliders.js |
| autoView | 15356 | 50 | — | 0190-sliders.js |
| ctlRoom | 15407 | 4 | — | 0190-sliders.js |
| withoutRoom | 15412 | 5 | — | 0190-sliders.js |
| gifRoom | 15418 | 5 | — | 0190-sliders.js |
| niceStep | 15423 | 6 | — | 0190-sliders.js |
| fmt | 15430 | 7 | — | 0190-sliders.js |
| gridValues | 15439 | 8 | — | 0190-sliders.js |
| viewOk | 15448 | 4 | — | 0190-sliders.js |
| draw | 15452 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15563 | 27 | — | 0190-sliders.js |
| shortValue | 15592 | 10 | — | 0190-sliders.js |
| zoom | 15602 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15633 | 134 | — | 0190-sliders.js |
| showPoint | 15767 | 22 | — | 0190-sliders.js |
| setItems | 15790 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15822 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15870 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15871 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15876 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15892 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15896 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15897 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15912 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15941 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15955 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15980 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16042 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16047 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16048 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16050 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16054 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16066 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16080 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16086 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16095 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16121 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16139 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16163 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16175 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16184 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16187 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16189 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16197 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16217 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16240 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16248 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16250 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16264 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16290 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16292 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16298 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16320 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16322 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16342 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16365 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16371 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16378 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16400 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16431 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16437 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16447 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16479 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16499 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16501 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16511 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16529 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16537 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16544 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16561 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16573 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16586 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16588 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16593 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16599 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16600 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16602 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16603 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16610 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16620 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16628 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16680 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16701 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16706 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16714 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16729 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16761 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16830 | 65 | — | 0230-area.js |
| syncAreaBox | 16896 | 8 | — | 0230-area.js |
| setAreaOpen | 16906 | 11 | — | 0230-area.js |
| revToggled | 16919 | 11 | — | 0230-area.js |
| revFailed | 16938 | 6 | — | 0230-area.js |
| revLit | 16944 | 1 | — | 0230-area.js |
| revTo3d | 16945 | 25 | — | 0230-area.js |
| revHint | 16972 | 13 | — | 0230-area.js |
| revReady | 16987 | 7 | — | 0230-area.js |
| buildShapes | 16998 | 27 | — | 0230-area.js |
| buildShapes2d | 17025 | 1 | — | 0230-area.js |
| drawShape2d | 17028 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17040 | 23 | — | 0230-area.js |
| areaG | 17063 | 1 | — | 0230-area.js |
| areaTyped | 17067 | 1 | — | 0230-area.js |
| areaPairChanged | 17068 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17140 | 16 | — | 0230-area.js |
| findCrossings | 17160 | 44 | — | 0230-area.js |
| crossingsOver | 17207 | 12 | — | 0230-area.js |
| short | 17220 | 1 | — | 0230-area.js |
| splitRoots | 17222 | 8 | — | 0230-area.js |
| computeArea | 17233 | 12 | — | 0230-area.js |
| areaNotDrawn | 17246 | 10 | — | 0230-area.js |
| areaKey | 17257 | 4 | — | 0230-area.js |
| showAreaMode | 17261 | 7 | — | 0230-area.js |
| setAreaMode | 17268 | 11 | — | 0230-area.js |
| revealArea | 17280 | 9 | — | 0230-area.js |
| computeAreaOnly | 17290 | 95 | — | 0230-area.js |
| seriesY | 17387 | 11 | — | 0230-area.js |
| drawArea | 17398 | 88 | — | 0230-area.js |
| fmtK | 17487 | 5 | — | 0230-area.js |
| revState | 17493 | 4 | — | 0230-area.js |
| revUndoable | 17497 | 12 | — | 0230-area.js |
| revRestore | 17509 | 7 | — | 0230-area.js |
| revOpen | 17517 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17536 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17537 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17539 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17544 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17556 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17559 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17572 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17587 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17636 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17643 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17650 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17661 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17684 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17705 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17719 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17729 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17733 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17788 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17790 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17936 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17963 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18054 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18200 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18232 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18245 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18261 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18262 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18264 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18276 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18289 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18296 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18300 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18311 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18517 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18534 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18700 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18718 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18721 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18745 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18765 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18772 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18797 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18810 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18876 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18989 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19024 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19037 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19067 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19089 | 1 | — | 0260-volume.js |
| shapeTo3d | 19091 | 7 | — | 0260-volume.js |
| buildVolume3d | 19098 | 146 | — | 0260-volume.js |
| volumeAuto | 19246 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19258 | 7 | — | 0260-volume.js |
| drawSphere | 19267 | 26 | — | 0260-volume.js |
| clearVolume | 19294 | 8 | — | 0260-volume.js |
| setVolumeShade | 19304 | 15 | — | 0260-volume.js |
| solidNow | 19327 | 7 | — | 0260-volume.js |
| showSolidValues | 19334 | 17 | — | 0260-volume.js |
| solidRefresh | 19352 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19357 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19364 | 30 | — | 0260-volume.js |
| volumeSetup | 19395 | 10 | — | 0260-volume.js |
| realRegion | 19415 | 10 | — | 0260-volume.js |
| findRealRegion | 19425 | 58 | — | 0260-volume.js |
| signChanges | 19484 | 9 | — | 0260-volume.js |
| polar | 19493 | 1 | — | 0260-volume.js |
| regionExpr | 19496 | 6 | — | 0260-volume.js |
| regionNumeric | 19504 | 10 | — | 0260-volume.js |
| regionDigits | 19515 | 1 | — | 0260-volume.js |
| regionExact | 19521 | 1 | — | 0260-volume.js |
| regionIntegral | 19524 | 8 | — | 0260-volume.js |
| aboutValue | 19533 | 1 | — | 0260-volume.js |
| computeVolume | 19536 | 32 | — | 0260-volume.js |
| encOffer | 19571 | 9 | — | 0260-volume.js |
| computeSurface | 19582 | 71 | — | 0260-volume.js |
| encD | 19676 | 1 | — | 0260-volume.js |
| encGrid | 19678 | 5 | — | 0260-volume.js |
| encParts | 19684 | 22 | — | 0260-volume.js |
| encEdge | 19708 | 14 | — | 0260-volume.js |
| nearSimples | 19723 | 12 | — | 0260-volume.js |
| nearSimple | 19735 | 1 | — | 0260-volume.js |
| shiftSq | 19737 | 1 | — | 0260-volume.js |
| encValues | 19739 | 1 | — | 0260-volume.js |
| encRound | 19741 | 39 | — | 0260-volume.js |
| encRect | 19782 | 33 | — | 0260-volume.js |
| encSum | 19817 | 28 | — | 0260-volume.js |
| encNumeric | 19847 | 6 | — | 0260-volume.js |
| encText | 19854 | 12 | — | 0260-volume.js |
| encExpr | 19868 | 13 | — | 0260-volume.js |
| encIntegral | 19883 | 20 | — | 0260-volume.js |
| encRegion | 19906 | 34 | — | 0260-volume.js |
| computeEnclosed | 19941 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20031 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20032 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20045 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20057 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20078 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20080 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20180 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20253 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20270 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20270 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20272 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20280 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20295 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20303 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20309 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20344 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20354 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20366 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20450 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20456 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20465 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20544 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20546 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20555 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20580 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20611 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20677 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20697 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20710 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20721 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20722 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20728 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20786 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20787 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20787 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20788 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20789 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20790 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20791 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20828 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20842 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20843 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20849 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20873 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20882 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20917 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20924 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20927 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20934 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20952 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20959 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20987 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20993 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20994 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21184 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21197 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21247 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21255 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21271 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21305 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21323 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21324 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21331 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21337 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21349 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21354 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21369 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21388 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21409 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21459 | 10 | — | 0290-3d-plot-1.js |
| labText | 21470 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21473 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21474 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21485 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21500 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21505 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21524 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21539 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21568 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21570 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21572 | 1 | — | 0290-3d-plot-1.js |
| digits | 21574 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21584 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21588 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21595 | 29 | — | 0290-3d-plot-1.js |
| digText | 21625 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21634 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21636 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21638 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21642 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21654 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21734 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21743 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21759 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21766 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21939 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21966 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21995 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22016 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22028 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22041 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22054 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22112 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22115 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22144 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22222 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22253 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22294 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22339 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22346 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22352 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22361 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22366 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22372 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22373 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22374 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22378 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22379 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22380 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22388 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22440 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22464 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22521 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22551 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22584 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22608 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22615 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22674 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22681 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22892 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22911 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22954 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22957 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22958 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22960 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22964 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22970 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23085 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23134 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23154 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23289 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23302 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23359 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23480 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23645 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23688 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23889 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23910 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23912 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23923 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23942 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23973 | 1 | — | 0310-3d-plot-3.js |
| pp | 23975 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23978 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23985 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23995 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24002 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24040 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24080 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24088 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24095 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24125 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24127 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24134 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24151 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24165 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24240 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24355 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24425 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24454 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24507 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24532 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24591 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24603 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24855 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24859 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25646 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25659 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25680 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25711 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25931 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25932 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25934 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25943 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25944 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25946 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25949 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25950 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25956 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25967 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25968 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25981 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26014 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26028 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26048 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26071 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26095 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26115 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26132 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26137 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26143 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26157 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26158 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26175 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26201 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26215 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26239 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26252 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26279 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26823 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26829 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26833 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26834 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26835 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26841 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26860 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26918 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26922 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26928 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26936 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26949 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27154 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27211 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27214 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27217 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27218 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27219 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27245 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27252 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27264 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27273 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27293 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27316 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27322 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27326 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27345 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27383 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27427 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27461 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27463 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27464 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27470 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27472 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27484 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27497 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27509 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27520 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27539 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27552 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27574 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27581 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27593 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27598 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27643 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27671 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27686 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27734 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27982 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28007 | 14 | — | 0380-user-definitions.js |
| noteNames | 28022 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28041 | 8 | — | 0380-user-definitions.js |
| noArgument | 28050 | 1 | — | 0380-user-definitions.js |
| savedForm | 28052 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28057 | 30 | — | 0380-user-definitions.js |
| renameDef | 28091 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28102 | 5 | — | 0380-user-definitions.js |
| defsNow | 28140 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28146 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28162 | 1 | — | 0380-user-definitions.js |
| openDefs | 28163 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28318 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28326 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28345 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28373 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28383 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28384 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28393 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28404 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28414 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28458 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28479 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28491 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28504 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28517 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28518 | 28 | — | 0400-history-search-selection.js |
| selKey | 28551 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28552 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28576 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28601 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28609 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28638 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28645 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28659 | 15 | — | 0400-history-search-selection.js |
| selMore | 28674 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28747 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28752 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28764 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28765 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28781 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28790 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28820 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28834 | 7 | — | 0410-memory-keys.js |
| showMemory | 28841 | 11 | — | 0410-memory-keys.js |
| memOp | 28858 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28877 | 1 | — | 0410-memory-keys.js |
| memRecall | 28886 | 3 | — | 0410-memory-keys.js |
| memAdd | 28891 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 28962 | 10 | — | 0420-what-is-new.js |
| NEWS_231 | 28972 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28986 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29003 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29008 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29025 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29035 | 5 | — | 0420-what-is-new.js |
| CARDS | 29042 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29051 | 5 | — | 0420-what-is-new.js |
| closeNews | 29058 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29059 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29103 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29126 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29127 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29130 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29141 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29143 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29171 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29177 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29185 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29190 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29199 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29249 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29251 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29267 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29277 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29287 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29295 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29297 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29318 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29340 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29358 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29367 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29384 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29387 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29393 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29402 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29412 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29423 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29448 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29452 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29459 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29480 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29481 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29495 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29501 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29507 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29522 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29626 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29633 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29661 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29667 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29676 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29683 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29690 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29696 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29701 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29706 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29707 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29708 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29717 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29722 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29733 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29740 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29764 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29767 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29784 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29815 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29825 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29830 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29833 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29836 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29840 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29851 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29870 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30092 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30109 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30111 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30119 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30123 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30130 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30139 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30146 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30153 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30176 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30177 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30181 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30193 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30207 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30269 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30302 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30389 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30402 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30439 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30441 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30443 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30446 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30453 | 1 | — | 0440-everyday-calculations.js |
| grown | 30456 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30458 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30537 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30539 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30578 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30585 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30587 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30588 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30590 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30590 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30592 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30594 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30597 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30601 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30601 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30603 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30604 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30605 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30607 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30609 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30622 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30626 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30627 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30631 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30690 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30700 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30710 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30808 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30882 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30931 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31008 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31052 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31062 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31122 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31129 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31131 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31151 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31152 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31153 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31155 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31158 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31159 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31205 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31220 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31224 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31230 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31236 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31283 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31299 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31301 | 5 | — | 0460-statistics-1.js |
| statNum | 31307 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31322 | 5 | — | 0460-statistics-1.js |
| statVal | 31331 | 4 | — | 0460-statistics-1.js |
| statPlain | 31343 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31354 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31366 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31378 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31391 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31398 | 4 | — | 0460-statistics-1.js |
| statMedian | 31408 | 1 | — | 0460-statistics-1.js |
| statSum | 31412 | 5 | — | 0460-statistics-1.js |
| statOne | 31418 | 17 | — | 0460-statistics-1.js |
| allSame | 31438 | 1 | — | 0460-statistics-1.js |
| statLine | 31441 | 17 | — | 0460-statistics-1.js |
| statR2 | 31460 | 10 | — | 0460-statistics-1.js |
| statModels | 31471 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31588 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31602 | 1 | — | 0460-statistics-1.js |
| notePut | 31603 | 1 | — | 0460-statistics-1.js |
| noteSum | 31604 | 1 | — | 0460-statistics-1.js |
| cellPut | 31607 | 1 | — | 0460-statistics-1.js |
| cellSum | 31608 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31609 | 21 | — | 0460-statistics-1.js |
| slipKey | 31658 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31660 | 155 | — | 0460-statistics-1.js |
| importDecode | 31832 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31850 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31871 | 7 | — | 0460-statistics-1.js |
| importParse | 31879 | 33 | — | 0460-statistics-1.js |
| importFailText | 31912 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31926 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31941 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32017 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32041 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32047 | 2 | — | 0460-statistics-1.js |
| noteWord | 32051 | 1 | — | 0460-statistics-1.js |
| noteUses | 32053 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32067 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32757 | 9 | — | 0470-statistics-2.js |
| DISTS | 32767 | 7 | — | 0470-statistics-2.js |
| distCheck | 32776 | 7 | — | 0470-statistics-2.js |
| distPdf | 32784 | 14 | — | 0470-statistics-2.js |
| distMoments | 32819 | 7 | — | 0470-statistics-2.js |
| distRange | 32826 | 8 | — | 0470-statistics-2.js |
| distExpr | 32840 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32855 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32875 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32918 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32946 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32962 | 8 | — | 0470-statistics-2.js |
| tickNum | 32970 | 1 | — | 0470-statistics-2.js |
| binStep | 32974 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32985 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32987 | 1 | — | 0470-statistics-2.js |
| statsNow | 32993 | 1 | — | 0470-statistics-2.js |
| statsWith | 33000 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33012 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33035 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33049 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33803 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33809 | 5 | — | 0470-statistics-2.js |
| unitKind | 33827 | 1 | — | 0470-statistics-2.js |
| convUnits | 33830 | 1 | — | 0470-statistics-2.js |
| unitShort | 33832 | 1 | — | 0470-statistics-2.js |
| unitName | 33834 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33836 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33837 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33839 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33841 | 4 | — | 0470-statistics-2.js |
| plainText | 33851 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33853 | 6 | — | 0470-statistics-2.js |
| currencySign | 33860 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33867 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33873 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33875 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33878 | 1 | — | 0470-statistics-2.js |
| unitParts | 33880 | 13 | — | 0470-statistics-2.js |
| unitWords | 33894 | 1 | — | 0470-statistics-2.js |
| unitFind | 33896 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33918 | 33 | — | 0470-statistics-2.js |
| openConverter | 33953 | 5 | — | 0470-statistics-2.js |
| convertPane | 33965 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33972 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34434 | 6 | — | 0480-tools-1.js |
| toolTexts | 34445 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34458 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34467 | 4 | — | 0480-tools-1.js |
| toolMoment | 34476 | 1 | — | 0480-tools-1.js |
| toolCopy | 34477 | 1 | — | 0480-tools-1.js |
| toolKeep | 34478 | 1 | — | 0480-tools-1.js |
| toolMemo | 34480 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34481 | 1 | — | 0480-tools-1.js |
| itApi | 34482 | 8 | — | 0480-tools-1.js |
| loadCAD | 34491 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34497 | 4 | — | 0480-tools-1.js |
| cadApi | 34501 | 12 | — | 0480-tools-1.js |
| openCAD | 34513 | 4 | — | 0480-tools-1.js |
| pickCad | 34519 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34544 | 8 | — | 0480-tools-1.js |
| cadArrived | 34552 | 26 | — | 0480-tools-1.js |
| loadAR | 34579 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34582 | 4 | — | 0480-tools-1.js |
| arApi | 34588 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34595 | 3 | — | 0480-tools-1.js |
| loadTech | 34601 | 4 | — | 0480-tools-1.js |
| jsonOf | 34605 | 1 | — | 0480-tools-1.js |
| techApi | 34606 | 23 | — | 0480-tools-1.js |
| openTech | 34629 | 3 | — | 0480-tools-1.js |
| openToolLine | 34633 | 1 | — | 0480-tools-1.js |
| itKindOf | 34638 | 17 | — | 0480-tools-1.js |
| itWork | 34655 | 4 | — | 0480-tools-1.js |
| itPreview | 34660 | 8 | — | 0480-tools-1.js |
| itCommit | 34669 | 13 | — | 0480-tools-1.js |
| updateItBand | 34685 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34701 | 3 | — | 0480-tools-1.js |
| useTool | 34704 | 11 | — | 0480-tools-1.js |
| toolRow | 34715 | 5 | — | 0480-tools-1.js |
| openTools | 34720 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34788 | 2 | — | 0480-tools-1.js |
| PV | 34791 | 23 | — | 0480-tools-1.js |
| PHYS | 34816 | 146 | — | 0480-tools-1.js |
| typedSig | 34964 | 8 | — | 0480-tools-1.js |
| sigRound | 34976 | 17 | — | 0480-tools-1.js |
| unitShow | 34994 | 1 | — | 0480-tools-1.js |
| supNum | 34995 | 1 | — | 0480-tools-1.js |
| unitDim | 34998 | 8 | — | 0480-tools-1.js |
| closedExpr | 35009 | 1 | — | 0480-tools-1.js |
| physValue | 35010 | 16 | — | 0480-tools-1.js |
| physParse | 35027 | 6 | — | 0480-tools-1.js |
| physAsk | 35046 | 1 | — | 0480-tools-1.js |
| physGate | 35048 | 21 | — | 0480-tools-1.js |
| physSolve | 35069 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35121 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35318 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35319 | 1 | — | 0480-tools-1.js |
| prRng | 35322 | 5 | — | 0480-tools-1.js |
| prGcd | 35327 | 1 | — | 0480-tools-1.js |
| prQ | 35328 | 1 | — | 0480-tools-1.js |
| prQtext | 35329 | 1 | — | 0480-tools-1.js |
| prPoly | 35332 | 9 | — | 0480-tools-1.js |
| prMake | 35342 | 75 | — | 0480-tools-1.js |
| prSteps | 35418 | 1 | — | 0480-tools-1.js |
| prAsk | 35419 | 6 | — | 0480-tools-1.js |
| prAnswer | 35426 | 8 | — | 0480-tools-1.js |
| prParts | 35435 | 7 | — | 0480-tools-1.js |
| prJudge | 35443 | 23 | — | 0480-tools-1.js |
| prHint | 35467 | 11 | — | 0480-tools-1.js |
| prRedo | 35478 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35479 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35480 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35484 | 2 | — | 0480-tools-1.js |
| prIsIT | 35486 | 1 | — | 0480-tools-1.js |
| prSub | 35487 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35488 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35489 | 76 | — | 0480-tools-1.js |
| prAskIT | 35565 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35591 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35603 | 18 | — | 0480-tools-1.js |
| prHintIT | 35622 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35650 | 32 | — | 0480-tools-1.js |
| itGoName | 35798 | 6 | — | 0490-tools-2.js |
| itGo | 35804 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35809 | 23 | — | 0490-tools-2.js |
| openITIndex | 35832 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35846 | 13 | — | 0490-tools-2.js |
| prPrint | 35859 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35869 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35979 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36063 | 1 | — | 0490-tools-2.js |
| cardOf | 36072 | 1 | — | 0490-tools-2.js |
| levelName | 36073 | 1 | — | 0490-tools-2.js |
| openLearn | 36074 | 31 | — | 0490-tools-2.js |
| cardGraph | 36106 | 37 | — | 0490-tools-2.js |
| cardExample | 36147 | 18 | — | 0490-tools-2.js |
| cardSection | 36165 | 1 | — | 0490-tools-2.js |
| symLearned | 36182 | 1 | — | 0490-tools-2.js |
| symDictInto | 36183 | 25 | — | 0490-tools-2.js |
| symExample | 36212 | 7 | — | 0490-tools-2.js |
| symSlider | 36220 | 28 | — | 0490-tools-2.js |
| openSymCard | 36249 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36276 | 33 | — | 0490-tools-2.js |
| openCard | 36310 | 34 | — | 0490-tools-2.js |
| autoArgs | 36345 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36346 | 27 | — | 0490-tools-2.js |
| keyWhere | 36377 | 8 | — | 0490-tools-2.js |
| howShown | 36385 | 1 | — | 0490-tools-2.js |
| howGo | 36386 | 1 | — | 0490-tools-2.js |
| howRow | 36387 | 9 | — | 0490-tools-2.js |
| cardForLine | 36397 | 24 | — | 0490-tools-2.js |
| cardKeys | 36422 | 1 | — | 0490-tools-2.js |
| cardHow | 36427 | 7 | — | 0490-tools-2.js |
| lsE | 36435 | 1 | — | 0490-tools-2.js |
| lsS | 36436 | 1 | — | 0490-tools-2.js |
| ownText | 36438 | 1 | — | 0490-tools-2.js |
| lessonFill | 36449 | 10 | — | 0490-tools-2.js |
| prHow | 36461 | 1 | — | 0490-tools-2.js |
| unitSheet | 36464 | 10 | — | 0490-tools-2.js |
| newestLine | 36477 | 1 | — | 0490-tools-2.js |
| openToolId | 36478 | 1 | — | 0490-tools-2.js |
| open3dTry | 36479 | 7 | — | 0490-tools-2.js |
| needLine | 36486 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36487 | 36 | — | 0490-tools-2.js |
| openAppCard | 36523 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36542 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36547 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36555 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36567 | 8 | — | 0500-lists.js |
| openLists | 36575 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36599 | 2 | — | 0510-result-actions.js |
| copyActs | 36601 | 1 | — | 0510-result-actions.js |
| valueSheet | 36602 | 6 | — | 0510-result-actions.js |
| resultSheet | 36616 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36629 | 7 | — | 0510-result-actions.js |
| keepResult | 36644 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36654 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36830 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37038 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37080 | 1 | — | 0520-settings.js |
| updateChips | 37081 | 12 | — | 0520-settings.js |
| fitBar | 37101 | 6 | — | 0520-settings.js |
| fitEntry | 37126 | 28 | — | 0520-settings.js |
| fieldInSight | 37156 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37166 | 10 | — | 0520-settings.js |
| precisionOther | 37177 | 6 | — | 0520-settings.js |
| cycle | 37183 | 7 | — | 0520-settings.js |
| quickNow | 37194 | 1 | — | 0520-settings.js |
| quickSheet | 37195 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37217 | 6 | — | 0520-settings.js |
| saveSettings | 37228 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37246 | 5 | — | 0530-about.js |
| shareApp | 37252 | 6 | — | 0530-about.js |
| sendFeedback | 37260 | 9 | — | 0530-about.js |
| openAbout | 37269 | 53 | — | 0530-about.js |
| loadLicenses | 37323 | 10 | — | 0530-about.js |
| openLicenses | 37333 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37362 | 1 | — | 0540-pro.js |
| proPrompt | 37368 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37405 | 5 | — | 0540-pro.js |
| openTerms | 37413 | 1 | — | 0540-pro.js |
| cautionLine | 37419 | 4 | — | 0540-pro.js |
| joinSentences | 37424 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37429 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37441 | 1 | — | 0540-pro.js |
| PRO_LINE | 37443 | 24 | — | 0540-pro.js |
| PRO_INFO | 37468 | 32 | — | 0540-pro.js |
| proFeatures | 37504 | 7 | — | 0540-pro.js |
| proIco | 37534 | 6 | — | 0540-pro.js |
| freeFeatures | 37541 | 6 | — | 0540-pro.js |
| openPro | 37547 | 7 | — | 0540-pro.js |
| proStrip | 37558 | 18 | — | 0540-pro.js |
| fillPro | 37576 | 78 | — | 0540-pro.js |
| buyPro | 37654 | 4 | — | 0540-pro.js |
| restorePro | 37658 | 5 | — | 0540-pro.js |
| proChanged | 37664 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37680 | 30 | — | 0550-export.js |
| plainNumber | 37715 | 4 | — | 0550-export.js |
| clearHistImport | 37727 | 4 | histImport | 0550-export.js |
| importHistory | 37731 | 6 | histImport | 0550-export.js |
| csvContext | 37752 | 6 | — | 0550-export.js |
| readContext | 37758 | 13 | — | 0550-export.js |
| mapSnapshot | 37771 | 1 | — | 0550-export.js |
| fitFormOk | 37776 | 1 | — | 0550-export.js |
| histArith | 37777 | 1 | — | 0550-export.js |
| histValueOk | 37778 | 1 | — | 0550-export.js |
| saysExact | 37781 | 1 | — | 0550-export.js |
| keptValueOk | 37782 | 1 | — | 0550-export.js |
| histDec | 37790 | 1 | — | 0550-export.js |
| histKindCell | 37798 | 1 | — | 0550-export.js |
| histValueCell | 37806 | 1 | — | 0550-export.js |
| histSolFits | 37809 | 9 | — | 0550-export.js |
| histValueFits | 37821 | 21 | — | 0550-export.js |
| histToolFromFile | 37846 | 15 | — | 0550-export.js |
| exprForm | 37865 | 1 | — | 0550-export.js |
| histKeyExpr | 37866 | 1 | — | 0550-export.js |
| histFromComma | 37868 | 7 | — | 0550-export.js |
| histFromFile | 37879 | 6 | — | 0550-export.js |
| histExprFromFile | 37888 | 4 | — | 0550-export.js |
| histMinute | 37894 | 1 | — | 0550-export.js |
| histFileSame | 37907 | 23 | — | 0550-export.js |
| histAnswerKey | 37933 | 6 | — | 0550-export.js |
| histSameLine | 37942 | 2 | — | 0550-export.js |
| renumberRead | 37948 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37963 | 6 | — | 0550-export.js |
| parseHistoryFile | 37970 | 98 | — | 0550-export.js |
| histCsvKey | 38093 | 1 | — | 0550-export.js |
| readHistoryFile | 38102 | 85 | histPinned | 0550-export.js |
| historyFileText | 38191 | 1 | — | 0550-export.js |
| exportHistory | 38194 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38218 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38223 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38231 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38241 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38247 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38256 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38274 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38304 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38327 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38339 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38350 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38388 | 7 | — | 0570-back-pause.js |
| resetKeys | 38399 | 5 | — | 0570-back-pause.js |
| resetSheet | 38404 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38429 | 12 | — | 0570-back-pause.js |
| undoReady | 38443 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38447 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38449 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38452 | 7 | — | 0570-back-pause.js |
| resetAll | 38459 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38489 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38498 | 23 | — | 0570-back-pause.js |
| defsOf | 38521 | 1 | — | 0570-back-pause.js |
| namesGone | 38523 | 10 | — | 0570-back-pause.js |
| putBackLater | 38536 | 7 | — | 0570-back-pause.js |
| lostSheet | 38545 | 10 | — | 0570-back-pause.js |
| resetUndo | 38555 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38616 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38625 | 4 | — | 0570-back-pause.js |
| plainObj | 38629 | 1 | — | 0570-back-pause.js |
| keptInner | 38631 | 1 | — | 0570-back-pause.js |
| nameOk | 38633 | 1 | — | 0570-back-pause.js |
| textOk | 38634 | 1 | — | 0570-back-pause.js |
| defVarOk | 38635 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38636 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38639 | 2 | — | 0570-back-pause.js |
| backupValue | 38642 | 57 | — | 0570-back-pause.js |
| backupCheck | 38702 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38751 | 4 | — | 0570-back-pause.js |
| utf8Size | 38776 | 10 | — | 0570-back-pause.js |
| megabytes | 38786 | 1 | — | 0570-back-pause.js |
| groupedInt | 38787 | 1 | — | 0570-back-pause.js |
| backupOver | 38789 | 35 | — | 0570-back-pause.js |
| backupData | 38825 | 24 | — | 0570-back-pause.js |
| backupExport | 38849 | 31 | — | 0570-back-pause.js |
| backupSaved | 38881 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38895 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38913 | 13 | — | 0570-back-pause.js |
| backupArrived | 38927 | 7 | — | 0570-back-pause.js |
| backupSheet | 38935 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38965 | 1 | — | 0570-back-pause.js |
| defineEach | 38967 | 13 | — | 0570-back-pause.js |
| backupApply | 38980 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39031 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39032 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39065 | 3 | — | 0580-boot.js |
| activeSkin | 39068 | 1 | — | 0580-boot.js |
| skinFace | 39070 | 6 | — | 0580-boot.js |
| openSettingAt | 39077 | 8 | — | 0580-boot.js |
| openThemes | 39086 | 5 | — | 0580-boot.js |
| closeSkinTip | 39096 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39097 | 21 | skinTip | 0580-boot.js |
| tellBars | 39121 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39131 | 7 | — | 0580-boot.js |
| addKeyHint | 39139 | 4 | — | 0580-boot.js |
| syncKeyHints | 39143 | 6 | — | 0580-boot.js |
| fitKeyHints | 39151 | 13 | — | 0580-boot.js |
| applyTheme | 39165 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39196 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39221 | 19 | — | 0580-boot.js |
| chooseLanguage | 39243 | 5 | — | 0580-boot.js |
| langAutoLabel | 39249 | 5 | — | 0580-boot.js |
| langAutoNote | 39254 | 1 | — | 0580-boot.js |
| setLanguage | 39255 | 25 | — | 0580-boot.js |
| laterScript | 39308 | 19 | — | 0580-boot.js |
| holdTaps | 39328 | 14 | — | 0580-boot.js |
| readKatex | 39343 | 13 | — | 0580-boot.js |
| afterStart | 39357 | 1 | — | 0580-boot.js |
| boot | 39358 | 33 | — | 0580-boot.js |
| startEngine | 39391 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39436 | 8 | — | 0580-boot.js |
