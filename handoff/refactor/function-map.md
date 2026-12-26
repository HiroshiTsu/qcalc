# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,692、ページの関数の一番上の関数 1,763、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24395 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32451 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31468 | 683 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25811 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5602 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24139 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33343 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27256 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29274 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14490 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36130 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17847 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26466 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23224 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9510 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34434 | 189 | tools | 0480-tools-1.js |
| build3d | 20532 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 22217 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21302 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18070 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23016 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11931 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31066 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27628 | 154 | user definitions | 0380-user-definitions.js |
| revShells | 17326 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| PHYS | 34173 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17590 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18634 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4955 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15193 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12100 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1826 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2821 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29511 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1648 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11252 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1833 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2326 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27809 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8626 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2788 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27922 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31340 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1830 | 57 | 2 | keepLine, releaseKept |
| histSel | 1808 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1835 | 8 | 2 | liveCell, liveCellOff |
| page | 2117 | 7 | 2 | setPage, settingsChanged |
| sugData | 13242 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1810 | 5 | 2 | memAdd, memOp |
| backupTip | 38319 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1808 | 4 | 2 | closeNews, showNews |
| fromBand | 1836 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5531 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5531 | 3 | 2 | commit, commitWork |
| skinTip | 38384 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1808 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1835 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1906 | 2 | 2 | autoFold, foldKeys |
| refitT | 819 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 900 | 1 | 2 | openSettings, saveSettings |
| livePending | 1834 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5531 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12589 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13242 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37022 | 1 | 2 | clearHistImport, importHistory |
| S | 868 | 81 | 1 | openSettings |
| NF | 932 | 45 | 1 | applyNumFmt |
| commaMode | 932 | 30 | 1 | applyNumFmt |
| engineReady | 3532 | 11 | 1 | startEngine |
| ansNos | 1666 | 10 | 1 | setAnsNos |
| PRO | 1211 | 6 | 1 | proChanged |
| keysFolded | 2370 | 6 | 1 | foldKeys |
| rpnKeys | 2281 | 5 | 1 | buildKeypad |
| dualKeys | 2326 | 5 | 1 | applyDualKeys |
| histTouching | 1849 | 4 | 1 | histTouchEnd |
| digitsSeen | 28700 | 4 | 1 | digitsMark |
| histReveal | 1839 | 3 | 1 | revealHistLine |
| pinch | 1966 | 3 | 1 | bindPinch |
| engineName | 36536 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1834 | 2 | 1 | showPreview |
| progEl | 2498 | 2 | 1 | progBand |
| rpnEl | 2698 | 2 | 1 | rpnPaint |
| previewTimer | 3532 | 2 | 1 | exprChanged |
| busyTimer | 5531 | 2 | 1 | commitWork |
| flashTimer | 5895 | 2 | 1 | flashRecorded |
| iRad | 15599 | 2 | 1 | computeCurveSolid |
| heldTimer | 378 | 1 | 1 | heldNote |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 577 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 797 | 1 | — | 0040-settings.js |
| clampText | 798 | 1 | — | 0040-settings.js |
| textFactor | 799 | 1 | — | 0040-settings.js |
| textScale | 800 | 1 | — | 0040-settings.js |
| histScale | 801 | 1 | — | 0040-settings.js |
| wrapMode | 809 | 1 | — | 0040-settings.js |
| wrapChars | 810 | 1 | — | 0040-settings.js |
| applyWrap | 811 | 5 | — | 0040-settings.js |
| applyTextSize | 820 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 836 | 5 | refitT | 0040-settings.js |
| setTextFactor | 843 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 914 | 4 | — | 0050-number-format.js |
| localeFormat | 921 | 11 | — | 0050-number-format.js |
| groupLike | 939 | 14 | — | 0050-number-format.js |
| applyNumFmt | 954 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 986 | 14 | — | 0050-number-format.js |
| isDigit | 1000 | 1 | — | 0050-number-format.js |
| ungroupDots | 1006 | 5 | — | 0050-number-format.js |
| unApart | 1014 | 1 | — | 0050-number-format.js |
| toInternal | 1015 | 12 | — | 0050-number-format.js |
| basedPoint | 1028 | 1 | — | 0050-number-format.js |
| toDisplay | 1033 | 1 | — | 0050-number-format.js |
| answerDisplay | 1035 | 1 | — | 0050-number-format.js |
| withSigns | 1036 | 7 | — | 0050-number-format.js |
| displayed | 1043 | 8 | — | 0050-number-format.js |
| mathSource | 1068 | 13 | — | 0050-number-format.js |
| commaMath | 1082 | 17 | — | 0050-number-format.js |
| decSign | 1100 | 1 | — | 0050-number-format.js |
| digitSpaces | 1112 | 27 | — | 0050-number-format.js |
| groupedRun | 1142 | 11 | — | 0050-number-format.js |
| barsProblem | 1156 | 5 | — | 0050-number-format.js |
| formatProblem | 1162 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1212 | 8 | — | 0060-pro.js |
| proOffered | 1220 | 1 | — | 0060-pro.js |
| hasPro | 1221 | 1 | — | 0060-pro.js |
| proGate | 1292 | 6 | — | 0060-pro.js |
| maxPrecision | 1298 | 1 | — | 0060-pro.js |
| try3dLeft | 1308 | 4 | — | 0060-pro.js |
| can3d | 1312 | 1 | — | 0060-pro.js |
| may3d | 1314 | 1 | — | 0060-pro.js |
| open3dOk | 1316 | 6 | — | 0060-pro.js |
| startTry3d | 1322 | 6 | — | 0060-pro.js |
| endTry3d | 1329 | 7 | — | 0060-pro.js |
| showTry3d | 1336 | 1 | — | 0060-pro.js |
| trycadLeft | 1341 | 1 | — | 0060-pro.js |
| trycadMark | 1345 | 1 | — | 0060-pro.js |
| trycadWasOn | 1346 | 1 | — | 0060-pro.js |
| cadOk | 1347 | 12 | — | 0060-pro.js |
| endTrycad | 1359 | 6 | — | 0060-pro.js |
| left3d | 1367 | 6 | — | 0060-pro.js |
| reviewApi | 1397 | 4 | — | 0060-pro.js |
| reviewRec | 1401 | 1 | — | 0060-pro.js |
| installTime | 1409 | 6 | — | 0060-pro.js |
| reviewWhy | 1416 | 22 | — | 0060-pro.js |
| reviewMoment | 1439 | 6 | — | 0060-pro.js |
| askReview | 1445 | 6 | — | 0060-pro.js |
| reviewNote | 1451 | 1 | — | 0060-pro.js |
| noteUse | 1457 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1462 | 9 | — | 0060-pro.js |
| reviewDone | 1472 | 7 | — | 0060-pro.js |
| decimalsOnly | 1486 | 1 | — | 0060-pro.js |
| optsFor | 1487 | 4 | — | 0060-pro.js |
| addNotes | 1494 | 4 | — | 0060-pro.js |
| exactBeside | 1501 | 4 | — | 0060-pro.js |
| plainerForms | 1505 | 18 | — | 0060-pro.js |
| engineOpts | 1523 | 7 | — | 0060-pro.js |
| timeLimit | 1553 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1571 | 14 | — | 0070-history.js |
| histLineCheck | 1613 | 16 | — | 0070-history.js |
| validAnsNo | 1629 | 1 | — | 0070-history.js |
| histNoOf | 1647 | 1 | — | 0070-history.js |
| numberLines | 1650 | 6 | histNo | 0070-history.js |
| ansSkip | 1665 | 1 | — | 0070-history.js |
| setAnsNos | 1674 | 4 | ansNos | 0070-history.js |
| ansOf | 1680 | 13 | — | 0070-history.js |
| ansFollowHistory | 1695 | 9 | — | 0070-history.js |
| ansOfNow | 1705 | 7 | — | 0070-history.js |
| keepAsAns | 1714 | 15 | — | 0070-history.js |
| ansAgain | 1729 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1752 | 6 | — | 0070-history.js |
| ansNowAt | 1759 | 6 | — | 0070-history.js |
| toAsk | 1780 | 1 | — | 0070-history.js |
| askUses | 1781 | 16 | — | 0070-history.js |
| saveHistoryNow | 1798 | 1 | — | 0070-history.js |
| trimHistory | 1801 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1860 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1866 | 1 | — | 0080-elements-1.js |
| histUser | 1867 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1868 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1894 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1909 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1920 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1942 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1948 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1967 | 1 | — | 0080-elements-1.js |
| pinchApply | 1970 | 9 | — | 0080-elements-1.js |
| freezeLong | 1983 | 9 | — | 0080-elements-1.js |
| thawLong | 1992 | 1 | — | 0080-elements-1.js |
| bindPinch | 1993 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2103 | 1 | — | 0080-elements-1.js |
| makeKey | 2142 | 46 | — | 0080-elements-1.js |
| bindPress | 2191 | 25 | — | 0080-elements-1.js |
| openVarPop | 2219 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2231 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2237 | 1 | — | 0080-elements-1.js |
| symPage | 2241 | 23 | — | 0080-elements-1.js |
| symFields | 2265 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2282 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2328 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2351 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2352 | 12 | — | 0080-elements-1.js |
| foldKeys | 2371 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2387 | 35 | — | 0080-elements-1.js |
| setPage | 2422 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2435 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2448 | 9 | — | 0080-elements-1.js |
| progOn | 2468 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2469 | 4 | — | 0080-elements-1.js |
| progType | 2474 | 7 | — | 0080-elements-1.js |
| progInt | 2482 | 5 | — | 0080-elements-1.js |
| progParts | 2487 | 11 | — | 0080-elements-1.js |
| progBand | 2499 | 10 | progEl | 0080-elements-1.js |
| progSave | 2509 | 1 | — | 0080-elements-1.js |
| rpnClean | 2525 | 10 | — | 0080-elements-1.js |
| rpnItem | 2536 | 8 | — | 0080-elements-1.js |
| rpnLine | 2545 | 1 | — | 0080-elements-1.js |
| rpnFill | 2547 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2554 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2561 | 1 | — | 0080-elements-1.js |
| rpnSave | 2563 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2564 | 1 | — | 0080-elements-1.js |
| rpnKey | 2568 | 7 | — | 0080-elements-1.js |
| rpnArg | 2578 | 14 | — | 0080-elements-1.js |
| rpnWork | 2595 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2605 | 1 | — | 0080-elements-1.js |
| rpnTake | 2606 | 16 | — | 0080-elements-1.js |
| rpnOp | 2622 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2647 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2658 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2669 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2675 | 7 | — | 0080-elements-1.js |
| rpnShown | 2686 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2699 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2728 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2731 | 6 | — | 0080-elements-1.js |
| progRefresh | 2738 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2743 | 37 | — | 0080-elements-1.js |
| offerUndo | 2789 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2794 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2812 | 6 | — | 0080-elements-1.js |
| nfOpts | 2822 | 1 | — | 0080-elements-1.js |
| tgt | 2826 | 1 | — | 0080-elements-1.js |
| boxed | 2826 | 1 | — | 0080-elements-1.js |
| targetChanged | 2829 | 1 | — | 0080-elements-1.js |
| boxSelected | 2831 | 1 | — | 0080-elements-1.js |
| insert | 2834 | 34 | — | 0080-elements-1.js |
| naturalKey | 2873 | 17 | — | 0080-elements-1.js |
| naturalMove | 2892 | 11 | — | 0080-elements-1.js |
| mlOn | 2911 | 1 | — | 0080-elements-1.js |
| mlSetup | 2922 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2953 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2955 | 1 | — | 0080-elements-1.js |
| mlFromField | 2959 | 22 | — | 0080-elements-1.js |
| mlPlain | 2981 | 5 | — | 0080-elements-1.js |
| mlChanged | 2988 | 9 | — | 0080-elements-1.js |
| mlText | 2997 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2998 | 2 | — | 0080-elements-1.js |
| mlWords | 3001 | 5 | — | 0080-elements-1.js |
| mlInsert | 3007 | 14 | — | 0080-elements-1.js |
| mlAction | 3022 | 8 | — | 0080-elements-1.js |
| action | 3030 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3120 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3239 | 14 | — | 0080-elements-1.js |
| autosize | 3253 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3275 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3282 | 15 | — | 0080-elements-1.js |
| revealX | 3297 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3320 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3355 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3356 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3392 | 1 | — | 0086-key-modes.js |
| kmParen | 3394 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3400 | 5 | — | 0086-key-modes.js |
| kmBuild | 3405 | 12 | — | 0086-key-modes.js |
| kmTitle | 3417 | 1 | — | 0086-key-modes.js |
| kmChoose | 3418 | 5 | — | 0086-key-modes.js |
| kmSet | 3423 | 4 | — | 0086-key-modes.js |
| kmSync | 3428 | 22 | — | 0086-key-modes.js |
| kmLeave | 3451 | 1 | — | 0086-key-modes.js |
| focusExpr | 3452 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3466 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3485 | 9 | — | 0090-elements-2.js |
| givenExpr | 3501 | 21 | — | 0090-elements-2.js |
| normalizeField | 3522 | 7 | — | 0090-elements-2.js |
| noteField | 3539 | 9 | — | 0090-elements-2.js |
| stepField | 3548 | 13 | — | 0090-elements-2.js |
| syncTyping | 3563 | 1 | — | 0090-elements-2.js |
| exprChanged | 3564 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3585 | 1 | — | 0090-elements-2.js |
| asRead | 3586 | 1 | — | 0090-elements-2.js |
| treeProblem | 3588 | 22 | — | 0090-elements-2.js |
| isOpen | 3611 | 1 | — | 0090-elements-2.js |
| updateMathView | 3615 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3648 | 9 | — | 0090-elements-2.js |
| mathMarks | 3660 | 9 | — | 0090-elements-2.js |
| naturalSource | 3673 | 8 | — | 0090-elements-2.js |
| revealAt | 3681 | 10 | — | 0090-elements-2.js |
| revealIn | 3692 | 5 | — | 0090-elements-2.js |
| inputNotes | 3742 | 70 | — | 0090-elements-2.js |
| withNotes | 3814 | 10 | — | 0090-elements-2.js |
| previewFor | 3826 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3851 | 9 | — | 0090-elements-2.js |
| previewRefs | 3863 | 9 | — | 0090-elements-2.js |
| runPreview | 3872 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3909 | 16 | — | 0090-elements-2.js |
| resultOf | 3927 | 1 | — | 0090-elements-2.js |
| shownText | 3928 | 6 | — | 0090-elements-2.js |
| displayResult | 3934 | 6 | — | 0090-elements-2.js |
| copyResultText | 3942 | 5 | — | 0090-elements-2.js |
| latexOf | 3950 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3984 | 20 | — | 0090-elements-2.js |
| ungroupText | 4006 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4012 | 4 | — | 0090-elements-2.js |
| resultText | 4016 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4027 | 40 | — | 0090-elements-2.js |
| supText | 4080 | 1 | — | 0090-elements-2.js |
| topApprox | 4082 | 13 | — | 0090-elements-2.js |
| resultLines | 4096 | 7 | — | 0090-elements-2.js |
| hasUnits | 4104 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4110 | 7 | — | 0090-elements-2.js |
| numberNodes | 4120 | 41 | — | 0090-elements-2.js |
| plainInto | 4162 | 14 | — | 0090-elements-2.js |
| groupText | 4182 | 14 | — | 0090-elements-2.js |
| mathWords | 4200 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4264 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4295 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4332 | 7 | — | 0090-elements-2.js |
| showResult | 4339 | 20 | — | 0090-elements-2.js |
| showReply | 4359 | 1 | — | 0090-elements-2.js |
| fitLines | 4362 | 33 | — | 0090-elements-2.js |
| isMathWord | 4398 | 1 | — | 0090-elements-2.js |
| mathResult | 4401 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4612 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4613 | 6 | — | 0090-elements-2.js |
| argName | 4699 | 8 | — | 0090-elements-2.js |
| argNames | 4707 | 1 | — | 0090-elements-2.js |
| kindText | 4708 | 7 | — | 0090-elements-2.js |
| localMessage | 4717 | 16 | — | 0090-elements-2.js |
| sayable | 4741 | 1 | — | 0090-elements-2.js |
| POLE | 4742 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4743 | 1 | — | 0090-elements-2.js |
| typedCall | 4745 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4749 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4760 | 1 | — | 0100-giac-1.js |
| casKind | 4764 | 4 | — | 0100-giac-1.js |
| lateReply | 4768 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4770 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4783 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4784 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4794 | 7 | — | 0100-giac-1.js |
| casHint | 4802 | 13 | — | 0100-giac-1.js |
| casLoad | 4818 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4822 | 9 | — | 0100-giac-1.js |
| casFailText | 4833 | 1 | — | 0100-giac-1.js |
| casPlain | 4840 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4841 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4846 | 6 | — | 0100-giac-1.js |
| casChecks | 4855 | 1 | — | 0100-giac-1.js |
| casSame | 4856 | 1 | — | 0100-giac-1.js |
| casClose | 4856 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4857 | 1 | — | 0100-giac-1.js |
| casCheck | 4857 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4864 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4894 | 21 | — | 0100-giac-1.js |
| casAngled | 4920 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4926 | 16 | — | 0100-giac-1.js |
| casSigned | 4945 | 9 | — | 0100-giac-1.js |
| casTry | 4955 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5103 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5126 | 64 | — | 0100-giac-1.js |
| whyNone | 5191 | 6 | — | 0100-giac-1.js |
| topArgs | 5198 | 10 | — | 0100-giac-1.js |
| orderNote | 5210 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5213 | 1 | — | 0100-giac-1.js |
| engineForm | 5214 | 1 | — | 0100-giac-1.js |
| exactAgain | 5225 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5236 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5274 | 15 | — | 0100-giac-1.js |
| quantityName | 5289 | 1 | — | 0100-giac-1.js |
| dimText | 5291 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5303 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5313 | 11 | — | 0100-giac-1.js |
| targetOf | 5324 | 13 | — | 0100-giac-1.js |
| dimSum | 5338 | 1 | — | 0100-giac-1.js |
| powersOf | 5339 | 1 | — | 0100-giac-1.js |
| sourceOf | 5341 | 12 | — | 0100-giac-1.js |
| showUnitLine | 5384 | 25 | — | 0100-giac-1.js |
| showPreview | 5417 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5429 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5430 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5431 | 36 | — | 0100-giac-1.js |
| inchHint | 5470 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5484 | 1 | — | 0100-giac-1.js |
| symbolNote | 5487 | 21 | — | 0100-giac-1.js |
| inNote | 5509 | 4 | — | 0100-giac-1.js |
| inchNote | 5513 | 10 | — | 0100-giac-1.js |
| cutMessage | 5524 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5546 | 1 | — | 0100-giac-1.js |
| fieldStep | 5547 | 1 | — | 0100-giac-1.js |
| later | 5548 | 1 | — | 0100-giac-1.js |
| waits | 5549 | 1 | — | 0100-giac-1.js |
| commit | 5570 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5589 | 7 | — | 0100-giac-1.js |
| exactCame | 5599 | 3 | — | 0100-giac-1.js |
| commitWork | 5602 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5887 | 1 | — | 0100-giac-1.js |
| keptStale | 5888 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5892 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5896 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5906 | 12 | — | 0100-giac-1.js |
| keepLine | 5918 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5959 | 20 | — | 0100-giac-1.js |
| releaseKept | 5981 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6013 | 1 | — | 0100-giac-1.js |
| keptCut | 6020 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6071 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6096 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6124 | 16 | — | 0100-giac-1.js |
| definitionMade | 6140 | 27 | — | 0100-giac-1.js |
| setInput | 6167 | 12 | — | 0100-giac-1.js |
| hasAns | 6185 | 1 | — | 0110-giac-2.js |
| ansResolved | 6186 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6207 | 7 | — | 0110-giac-2.js |
| announce | 6239 | 7 | — | 0110-giac-2.js |
| formBoxes | 6272 | 1 | — | 0110-giac-2.js |
| cfRow | 6274 | 1 | — | 0110-giac-2.js |
| cfCol | 6275 | 1 | — | 0110-giac-2.js |
| cfOp | 6276 | 1 | — | 0110-giac-2.js |
| cfBig | 6277 | 1 | — | 0110-giac-2.js |
| cfT | 6278 | 1 | — | 0110-giac-2.js |
| cfLbl | 6279 | 1 | — | 0110-giac-2.js |
| textWidth | 6379 | 1 | — | 0110-giac-2.js |
| cfTeX | 6381 | 1 | — | 0110-giac-2.js |
| renderTeX | 6382 | 4 | — | 0110-giac-2.js |
| scanBox | 6390 | 11 | — | 0110-giac-2.js |
| boxText | 6402 | 5 | — | 0110-giac-2.js |
| asUnknown | 6410 | 5 | — | 0110-giac-2.js |
| formUnknown | 6418 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6420 | 9 | — | 0110-giac-2.js |
| formVar | 6430 | 5 | — | 0110-giac-2.js |
| formValue | 6435 | 10 | — | 0110-giac-2.js |
| eqNames | 6446 | 4 | — | 0110-giac-2.js |
| countEq | 6450 | 1 | — | 0110-giac-2.js |
| formProblems | 6452 | 36 | — | 0110-giac-2.js |
| formMissing | 6489 | 9 | — | 0110-giac-2.js |
| openForm | 6499 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6622 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6684 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6708 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6758 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6762 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6797 | 7 | — | 0110-giac-2.js |
| showCellPos | 6804 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6809 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6838 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6848 | 1 | — | 0110-giac-2.js |
| buildEquations | 6849 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6883 | 2 | — | 0110-giac-2.js |
| removeEquation | 6885 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6896 | 6 | — | 0110-giac-2.js |
| eqSide | 6903 | 5 | — | 0110-giac-2.js |
| solveExpr | 6908 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6922 | 4 | — | 0110-giac-2.js |
| closeForm | 6926 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6938 | 4 | — | 0110-giac-2.js |
| focusBox | 6945 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6954 | 11 | — | 0110-giac-2.js |
| formEnter | 6968 | 17 | — | 0110-giac-2.js |
| formChanged | 6985 | 68 | — | 0110-giac-2.js |
| revealResult | 7057 | 14 | — | 0110-giac-2.js |
| formInsert | 7072 | 17 | — | 0110-giac-2.js |
| formCalculate | 7089 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7122 | 8 | — | 0110-giac-2.js |
| formRestore | 7130 | 8 | — | 0110-giac-2.js |
| formRemember | 7139 | 19 | — | 0110-giac-2.js |
| keepDraft | 7161 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7166 | 5 | — | 0110-giac-2.js |
| formStep | 7172 | 14 | — | 0110-giac-2.js |
| formClear | 7186 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7197 | 23 | — | 0110-giac-2.js |
| matrixCells | 7221 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7231 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7244 | 8 | — | 0110-giac-2.js |
| tableIn | 7261 | 18 | — | 0110-giac-2.js |
| splitRow | 7279 | 1 | — | 0110-giac-2.js |
| pasteValue | 7286 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7294 | 10 | — | 0110-giac-2.js |
| pastedValues | 7305 | 7 | — | 0110-giac-2.js |
| pastedCells | 7313 | 8 | — | 0110-giac-2.js |
| pasteText | 7323 | 6 | — | 0110-giac-2.js |
| clipApi | 7332 | 1 | — | 0110-giac-2.js |
| clipShow | 7335 | 4 | — | 0110-giac-2.js |
| clipLook | 7339 | 8 | — | 0110-giac-2.js |
| clipPaste | 7347 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7360 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7429 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7438 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7467 | 27 | — | 0110-giac-2.js |
| parseBlock | 7495 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7509 | 21 | — | 0110-giac-2.js |
| formPaste | 7530 | 28 | — | 0110-giac-2.js |
| splitTop | 7560 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7571 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7614 | 9 | — | 0110-giac-2.js |
| hasX | 7629 | 1 | — | 0110-giac-2.js |
| r6 | 7630 | 1 | — | 0110-giac-2.js |
| eqVars | 7631 | 4 | — | 0110-giac-2.js |
| formGraphable | 7635 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7655 | 12 | — | 0110-giac-2.js |
| around | 7667 | 1 | — | 0110-giac-2.js |
| pairText | 7668 | 1 | — | 0110-giac-2.js |
| formGraph | 7669 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7753 | 11 | — | 0120-giac-3.js |
| plotSystem | 7765 | 15 | — | 0120-giac-3.js |
| matrixRows | 7791 | 15 | — | 0120-giac-3.js |
| graphRoute | 7806 | 39 | — | 0120-giac-3.js |
| graphOf | 7845 | 23 | — | 0120-giac-3.js |
| graphLabel | 7869 | 2 | — | 0120-giac-3.js |
| plottable | 7876 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7885 | 1 | — | 0120-giac-3.js |
| beforeClose | 7887 | 4 | — | 0120-giac-3.js |
| selectBox | 7893 | 17 | — | 0120-giac-3.js |
| firstPart | 7912 | 1 | — | 0120-giac-3.js |
| referenceParts | 7926 | 1 | — | 0120-giac-3.js |
| referenceText | 7927 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7928 | 1 | — | 0120-giac-3.js |
| lineRefs | 7930 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7931 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7958 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7980 | 1 | — | 0120-giac-3.js |
| refsPut | 7982 | 22 | — | 0120-giac-3.js |
| putAns | 8008 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8019 | 1 | — | 0120-giac-3.js |
| isOwnName | 8030 | 1 | — | 0120-giac-3.js |
| ansApart | 8031 | 1 | — | 0120-giac-3.js |
| ansFixed | 8032 | 12 | — | 0120-giac-3.js |
| ansNot | 8044 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8058 | 1 | — | 0120-giac-3.js |
| hasConstant | 8091 | 4 | — | 0120-giac-3.js |
| rowValue | 8096 | 9 | — | 0120-giac-3.js |
| insertText | 8109 | 1 | — | 0120-giac-3.js |
| wrapValue | 8110 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8113 | 7 | — | 0120-giac-3.js |
| roundHowText | 8121 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8127 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8133 | 1 | — | 0120-giac-3.js |
| sureZeros | 8138 | 5 | — | 0120-giac-3.js |
| farFrom | 8144 | 8 | — | 0120-giac-3.js |
| halfUlp | 8153 | 1 | — | 0120-giac-3.js |
| keptValue | 8161 | 10 | — | 0120-giac-3.js |
| applyUnc | 8173 | 1 | — | 0120-giac-3.js |
| settlePM | 8178 | 1 | — | 0120-giac-3.js |
| settleUnc | 8183 | 23 | — | 0120-giac-3.js |
| pmRight | 8223 | 1 | — | 0120-giac-3.js |
| lossKind | 8224 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8239 | 1 | — | 0120-giac-3.js |
| lossFound | 8243 | 18 | — | 0120-giac-3.js |
| settleLoss | 8263 | 35 | — | 0120-giac-3.js |
| lossPreview | 8300 | 6 | — | 0120-giac-3.js |
| decParts | 8308 | 1 | — | 0120-giac-3.js |
| sigDigits | 8310 | 1 | — | 0120-giac-3.js |
| roundSig | 8312 | 1 | — | 0120-giac-3.js |
| decAgree | 8314 | 1 | — | 0120-giac-3.js |
| curPrecision | 8316 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8320 | 1 | — | 0120-giac-3.js |
| ansBack | 8336 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8354 | 1 | — | 0120-giac-3.js |
| bigGet | 8360 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8363 | 1 | — | 0120-giac-3.js |
| bigTried | 8364 | 1 | — | 0120-giac-3.js |
| hpGet | 8365 | 1 | — | 0120-giac-3.js |
| selUnc | 8369 | 5 | — | 0120-giac-3.js |
| lineUsable | 8375 | 1 | — | 0120-giac-3.js |
| refApprox | 8377 | 7 | — | 0120-giac-3.js |
| refineRefs | 8388 | 36 | — | 0120-giac-3.js |
| askExact | 8430 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8438 | 10 | — | 0120-giac-3.js |
| knowSure | 8450 | 26 | — | 0120-giac-3.js |
| sureRefs | 8477 | 6 | — | 0120-giac-3.js |
| lineAgain | 8488 | 1 | — | 0120-giac-3.js |
| ungrouped | 8489 | 1 | — | 0120-giac-3.js |
| bigExact | 8490 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8531 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8543 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8549 | 4 | — | 0120-giac-3.js |
| insertResult | 8554 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8593 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8602 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8604 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8610 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8611 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8619 | 1 | — | 0120-giac-3.js |
| renderHistory | 8627 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8666 | 4 | — | 0120-giac-3.js |
| drawOlder | 8670 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8685 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8689 | 12 | — | 0120-giac-3.js |
| historyItem | 8702 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8765 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8791 | 16 | — | 0120-giac-3.js |
| oneItems | 8814 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8815 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8816 | 11 | — | 0120-giac-3.js |
| oneLines | 8827 | 14 | — | 0120-giac-3.js |
| edgeFade | 8843 | 6 | — | 0120-giac-3.js |
| fadeSel | 8853 | 1 | — | 0120-giac-3.js |
| fadesIn | 8854 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8867 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8879 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8910 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8962 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8963 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8971 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9006 | 1 | — | 0120-giac-3.js |
| historyMenu | 9007 | 93 | — | 0120-giac-3.js |
| functionOfX | 9103 | 8 | — | 0120-giac-3.js |
| outerParens | 9112 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9131 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9190 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9200 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9210 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9223 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9228 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9240 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9242 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9255 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9258 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9278 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9284 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9285 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9292 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9322 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9323 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9327 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9345 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9463 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9510 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9701 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9763 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9798 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9819 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10933 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10947 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10950 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10956 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10957 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10974 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10978 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10979 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10991 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11001 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11063 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11103 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11236 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11278 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11285 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11286 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11298 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11299 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11300 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11301 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11307 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11333 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11344 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11358 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11426 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11468 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11477 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11486 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11495 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11505 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11521 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11529 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11535 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11551 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11556 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11568 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11569 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11571 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11574 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11580 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11593 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11594 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11596 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11603 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11621 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11632 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11637 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11651 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11667 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11674 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11682 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11683 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11732 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11734 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11781 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11799 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11807 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11828 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11829 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11842 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11858 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11892 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11906 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11913 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11914 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11926 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11931 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12092 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12102 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12120 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12129 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12150 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12156 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12177 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12183 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12193 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12208 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12240 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12245 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12284 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12314 | 4 | — | 0150-a-line-of-the.js |
| layers | 12318 | 17 | — | 0150-a-line-of-the.js |
| panel | 12337 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12382 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12457 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12465 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12482 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12533 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12563 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12590 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12595 | 14 | — | 0160-examples.js |
| runStarter | 12609 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12619 | 1 | — | 0160-examples.js |
| useExample | 12761 | 4 | — | 0160-examples.js |
| openExamples | 12765 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12801 | 8 | — | 0170-catalogs.js |
| readCatalog | 12809 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12863 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12871 | 7 | — | 0170-catalogs.js |
| catName | 12919 | 1 | — | 0170-catalogs.js |
| openCatalog | 13081 | 68 | — | 0170-catalogs.js |
| localName | 13154 | 8 | — | 0170-catalogs.js |
| catalogRow | 13162 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13202 | 6 | — | 0170-catalogs.js |
| argSep | 13210 | 1 | — | 0170-catalogs.js |
| syntaxText | 13211 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13222 | 4 | — | 0170-catalogs.js |
| useItem | 13226 | 5 | — | 0170-catalogs.js |
| unitText | 13269 | 5 | — | 0170-catalogs.js |
| loadSugData | 13274 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13281 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13309 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13325 | 15 | — | 0170-catalogs.js |
| unitsIn | 13342 | 14 | — | 0170-catalogs.js |
| unitNote | 13356 | 1 | — | 0170-catalogs.js |
| conversionChips | 13384 | 13 | — | 0170-catalogs.js |
| nameChips | 13399 | 40 | — | 0170-catalogs.js |
| unitCategory | 13440 | 4 | — | 0170-catalogs.js |
| showSuggest | 13444 | 11 | — | 0170-catalogs.js |
| applySuggest | 13456 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13483 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13525 | 62 | — | 0170-catalogs.js |
| argContext | 13593 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13611 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13648 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13680 | 1 | — | 0180-plot.js |
| topParts | 13682 | 12 | — | 0180-plot.js |
| topEquals | 13695 | 9 | — | 0180-plot.js |
| polarText | 13705 | 1 | — | 0180-plot.js |
| lineItems | 13707 | 28 | — | 0180-plot.js |
| equal2dKey | 13739 | 1 | — | 0180-plot.js |
| equal2dFor | 13740 | 9 | — | 0180-plot.js |
| plotItems | 13749 | 7 | — | 0180-plot.js |
| itemDefines | 13759 | 1 | — | 0180-plot.js |
| boxKind | 13774 | 1 | — | 0180-plot.js |
| tRange | 13776 | 1 | — | 0180-plot.js |
| sampleCurve | 13778 | 28 | — | 0180-plot.js |
| marchCells | 13808 | 48 | — | 0180-plot.js |
| gridAxis | 13856 | 1 | — | 0180-plot.js |
| computeImplicit | 13858 | 50 | — | 0180-plot.js |
| implicitWindow | 13909 | 8 | — | 0180-plot.js |
| shownExpr | 13920 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13932 | 1 | — | 0190-sliders.js |
| fkLetters | 13935 | 4 | — | 0190-sliders.js |
| sliderLetters | 13939 | 10 | — | 0190-sliders.js |
| withSliders | 13950 | 4 | — | 0190-sliders.js |
| sliderOf | 13957 | 9 | — | 0190-sliders.js |
| sliderSet | 13966 | 5 | — | 0190-sliders.js |
| sliderValues | 13971 | 5 | — | 0190-sliders.js |
| sliderShown | 13976 | 1 | — | 0190-sliders.js |
| sliderBox | 13979 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14107 | 22 | — | 0190-sliders.js |
| sliderGif | 14131 | 39 | — | 0190-sliders.js |
| frameWithBand | 14171 | 12 | — | 0190-sliders.js |
| closedCurve | 14185 | 6 | — | 0190-sliders.js |
| selfCrossings | 14197 | 35 | — | 0190-sliders.js |
| crossesItself | 14232 | 40 | — | 0190-sliders.js |
| polarCover | 14281 | 42 | — | 0190-sliders.js |
| overlapShare | 14323 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14363 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14394 | 1 | — | 0190-sliders.js |
| curveValue | 14395 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14416 | 23 | — | 0190-sliders.js |
| computeCurves | 14439 | 12 | — | 0190-sliders.js |
| curvesBox | 14452 | 8 | — | 0190-sliders.js |
| drawCurves | 14460 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14480 | 10 | — | 0190-sliders.js |
| openPlot | 14490 | 212 | — | 0190-sliders.js |
| openPlotWith | 14710 | 30 | — | 0190-sliders.js |
| askEngine | 14745 | 4 | — | 0190-sliders.js |
| askNumber | 14754 | 4 | — | 0190-sliders.js |
| askText | 14760 | 1 | — | 0190-sliders.js |
| withoutC | 14764 | 8 | — | 0190-sliders.js |
| applyPending | 14773 | 45 | — | 0190-sliders.js |
| compute | 14818 | 98 | — | 0190-sliders.js |
| autoView | 14916 | 50 | — | 0190-sliders.js |
| ctlRoom | 14967 | 4 | — | 0190-sliders.js |
| withoutRoom | 14972 | 5 | — | 0190-sliders.js |
| gifRoom | 14978 | 5 | — | 0190-sliders.js |
| niceStep | 14983 | 6 | — | 0190-sliders.js |
| fmt | 14990 | 7 | — | 0190-sliders.js |
| gridValues | 14999 | 8 | — | 0190-sliders.js |
| viewOk | 15008 | 4 | — | 0190-sliders.js |
| draw | 15012 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15123 | 27 | — | 0190-sliders.js |
| shortValue | 15152 | 10 | — | 0190-sliders.js |
| zoom | 15162 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15193 | 134 | — | 0190-sliders.js |
| showPoint | 15327 | 22 | — | 0190-sliders.js |
| setItems | 15350 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15382 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15430 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15431 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15436 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15452 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15456 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15457 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15472 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15501 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15511 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15536 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15597 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15602 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15603 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15605 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15609 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15620 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15631 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15641 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15667 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15685 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15709 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15721 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15730 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15733 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15735 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15743 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15763 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15786 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15794 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15796 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15810 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15836 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15838 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15844 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15859 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15867 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15869 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15889 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15912 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15918 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15925 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15947 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15978 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15984 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15994 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16026 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16046 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16048 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16058 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16076 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16084 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16091 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16108 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16120 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16133 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16135 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16140 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16146 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16147 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16149 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16150 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16157 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16167 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16175 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16227 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16232 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16240 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16255 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16287 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16355 | 62 | — | 0230-area.js |
| syncAreaBox | 16418 | 8 | — | 0230-area.js |
| setAreaOpen | 16428 | 11 | — | 0230-area.js |
| revToggled | 16441 | 11 | — | 0230-area.js |
| revFailed | 16460 | 6 | — | 0230-area.js |
| revLit | 16466 | 1 | — | 0230-area.js |
| revTo3d | 16467 | 25 | — | 0230-area.js |
| revHint | 16494 | 13 | — | 0230-area.js |
| revReady | 16509 | 7 | — | 0230-area.js |
| buildShapes | 16520 | 27 | — | 0230-area.js |
| buildShapes2d | 16547 | 1 | — | 0230-area.js |
| drawShape2d | 16550 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16562 | 23 | — | 0230-area.js |
| areaG | 16585 | 1 | — | 0230-area.js |
| areaTyped | 16589 | 1 | — | 0230-area.js |
| areaPairChanged | 16590 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16662 | 16 | — | 0230-area.js |
| findCrossings | 16682 | 44 | — | 0230-area.js |
| crossingsOver | 16729 | 12 | — | 0230-area.js |
| niceNumber | 16743 | 14 | — | 0230-area.js |
| short | 16757 | 1 | — | 0230-area.js |
| splitRoots | 16759 | 8 | — | 0230-area.js |
| computeArea | 16770 | 11 | — | 0230-area.js |
| areaNotDrawn | 16782 | 10 | — | 0230-area.js |
| areaKey | 16793 | 4 | — | 0230-area.js |
| showAreaMode | 16797 | 7 | — | 0230-area.js |
| setAreaMode | 16804 | 11 | — | 0230-area.js |
| revealArea | 16816 | 9 | — | 0230-area.js |
| computeAreaOnly | 16826 | 95 | — | 0230-area.js |
| seriesY | 16923 | 11 | — | 0230-area.js |
| drawArea | 16934 | 88 | — | 0230-area.js |
| fmtK | 17023 | 5 | — | 0230-area.js |
| revState | 17029 | 4 | — | 0230-area.js |
| revUndoable | 17033 | 12 | — | 0230-area.js |
| revRestore | 17045 | 7 | — | 0230-area.js |
| revOpen | 17053 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17072 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17073 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17075 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17080 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17092 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17095 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17108 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17123 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17172 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17179 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17186 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17197 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17220 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17241 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17255 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17265 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17269 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17324 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17326 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17472 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17499 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17590 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17736 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17768 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17781 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17797 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17798 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17800 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17812 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17825 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17832 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17836 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17847 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18053 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18070 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18236 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18254 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18257 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18281 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18301 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18308 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18333 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18346 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18412 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18525 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18560 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18573 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18603 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18625 | 1 | — | 0260-volume.js |
| shapeTo3d | 18627 | 7 | — | 0260-volume.js |
| buildVolume3d | 18634 | 143 | — | 0260-volume.js |
| volumeAuto | 18779 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18791 | 6 | — | 0260-volume.js |
| drawSphere | 18799 | 26 | — | 0260-volume.js |
| clearVolume | 18826 | 8 | — | 0260-volume.js |
| setVolumeShade | 18836 | 15 | — | 0260-volume.js |
| solidNow | 18859 | 7 | — | 0260-volume.js |
| showSolidValues | 18866 | 17 | — | 0260-volume.js |
| solidRefresh | 18884 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18889 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18896 | 30 | — | 0260-volume.js |
| volumeSetup | 18927 | 10 | — | 0260-volume.js |
| realRegion | 18947 | 10 | — | 0260-volume.js |
| findRealRegion | 18957 | 58 | — | 0260-volume.js |
| signChanges | 19016 | 9 | — | 0260-volume.js |
| polar | 19025 | 1 | — | 0260-volume.js |
| regionExpr | 19028 | 6 | — | 0260-volume.js |
| regionNumeric | 19036 | 10 | — | 0260-volume.js |
| regionDigits | 19047 | 1 | — | 0260-volume.js |
| regionExact | 19053 | 1 | — | 0260-volume.js |
| regionIntegral | 19056 | 8 | — | 0260-volume.js |
| aboutValue | 19065 | 1 | — | 0260-volume.js |
| computeVolume | 19068 | 32 | — | 0260-volume.js |
| encOffer | 19103 | 9 | — | 0260-volume.js |
| computeSurface | 19114 | 71 | — | 0260-volume.js |
| encD | 19208 | 1 | — | 0260-volume.js |
| encGrid | 19210 | 5 | — | 0260-volume.js |
| encParts | 19216 | 22 | — | 0260-volume.js |
| encEdge | 19240 | 14 | — | 0260-volume.js |
| nearSimples | 19255 | 12 | — | 0260-volume.js |
| nearSimple | 19267 | 1 | — | 0260-volume.js |
| shiftSq | 19269 | 1 | — | 0260-volume.js |
| encValues | 19271 | 1 | — | 0260-volume.js |
| encRound | 19273 | 39 | — | 0260-volume.js |
| encRect | 19314 | 33 | — | 0260-volume.js |
| encSum | 19349 | 28 | — | 0260-volume.js |
| encNumeric | 19379 | 6 | — | 0260-volume.js |
| encText | 19386 | 12 | — | 0260-volume.js |
| encExpr | 19400 | 13 | — | 0260-volume.js |
| encIntegral | 19415 | 20 | — | 0260-volume.js |
| encRegion | 19438 | 34 | — | 0260-volume.js |
| computeEnclosed | 19473 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19563 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19564 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19577 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19589 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19610 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19612 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19712 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19785 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19802 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19802 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19804 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19812 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19827 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19835 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19841 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19876 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19886 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19898 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19982 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19988 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19997 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20076 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20078 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20087 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20112 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20143 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20209 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20229 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20242 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20253 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20254 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20260 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20318 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20319 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20319 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20320 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20321 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20322 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20323 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20360 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20374 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20375 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20381 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20405 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20414 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20449 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20456 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20459 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20466 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20484 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20491 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20519 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20526 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20531 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20532 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20720 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20733 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20783 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20791 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20807 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20841 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20859 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20860 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20867 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20873 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20885 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20890 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20905 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20924 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20945 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20995 | 10 | — | 0290-3d-plot-1.js |
| labText | 21006 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21009 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21010 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21021 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21036 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21041 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21060 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21075 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21104 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21106 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21108 | 1 | — | 0290-3d-plot-1.js |
| digits | 21110 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21120 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21124 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21131 | 29 | — | 0290-3d-plot-1.js |
| digText | 21161 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21170 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21172 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21174 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21178 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21190 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21270 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21279 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21295 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21302 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21475 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21502 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21531 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21552 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21564 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21577 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21590 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21648 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21651 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21680 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21758 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21789 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21830 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21875 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21882 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21888 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21897 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21902 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21908 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21909 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21910 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21914 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21915 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21916 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21924 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21976 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22000 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22057 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22087 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22120 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22144 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22151 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22210 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22217 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22428 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22447 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22490 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22493 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22494 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22496 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22500 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22506 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22621 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22670 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22690 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22825 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22838 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22895 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23016 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23181 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23224 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23425 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23446 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23448 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23459 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23478 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23509 | 1 | — | 0310-3d-plot-3.js |
| pp | 23511 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23514 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23521 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23531 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23538 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23576 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23616 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23624 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23631 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23661 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23663 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23670 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23687 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23701 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23776 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23891 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23961 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23990 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24043 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24068 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24127 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24139 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24391 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24395 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25182 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25195 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25216 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25247 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25467 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25468 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25470 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25479 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25480 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25482 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25485 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25486 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25492 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25503 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25504 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25517 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25550 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25564 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25584 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25607 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25631 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25651 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25668 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25673 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25679 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25693 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25694 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25711 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25737 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25748 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25772 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25785 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25811 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26351 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26357 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26359 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26378 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26436 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26440 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26446 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26454 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26466 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26671 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26733 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26736 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26739 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26740 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26741 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26767 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26774 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26786 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26795 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26815 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26838 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26844 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26848 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26867 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26905 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26949 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26983 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26985 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26986 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26992 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26994 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27006 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27019 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27031 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27042 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27061 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27074 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27096 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27103 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27115 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27120 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27165 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27193 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27208 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27256 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27479 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27504 | 14 | — | 0380-user-definitions.js |
| noteNames | 27519 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27538 | 8 | — | 0380-user-definitions.js |
| noArgument | 27547 | 1 | — | 0380-user-definitions.js |
| savedForm | 27549 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27554 | 30 | — | 0380-user-definitions.js |
| renameDef | 27588 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27599 | 5 | — | 0380-user-definitions.js |
| defsNow | 27605 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27611 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27627 | 1 | — | 0380-user-definitions.js |
| openDefs | 27628 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27783 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27791 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27810 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27838 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27848 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27849 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27858 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27869 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27879 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27923 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27944 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27956 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27969 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27982 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27983 | 28 | — | 0400-history-search-selection.js |
| selKey | 28016 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28017 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28041 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28066 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28074 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28103 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28111 | 12 | — | 0400-history-search-selection.js |
| selMore | 28123 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28196 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28201 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28213 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28214 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28230 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28239 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28269 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28283 | 7 | — | 0410-memory-keys.js |
| showMemory | 28290 | 10 | — | 0410-memory-keys.js |
| memOp | 28306 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28325 | 1 | — | 0410-memory-keys.js |
| memRecall | 28334 | 3 | — | 0410-memory-keys.js |
| memAdd | 28339 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28409 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28415 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28432 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28437 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28454 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28464 | 5 | — | 0420-what-is-new.js |
| CARDS | 28471 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28479 | 5 | — | 0420-what-is-new.js |
| closeNews | 28486 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28487 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28531 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28554 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28555 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28558 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28569 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28571 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28600 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28610 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28615 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28624 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28674 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28676 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28692 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28701 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28710 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28728 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28750 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28768 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28777 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28794 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28797 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28803 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28812 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28822 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28833 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28858 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28862 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28869 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28890 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28891 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28905 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28911 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28917 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28932 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29036 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29043 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29071 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29077 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29086 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29093 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29100 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29102 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29108 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29113 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29118 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29119 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29120 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29129 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29134 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29145 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29152 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29176 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29179 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29196 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29227 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29234 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29237 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29240 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29244 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29255 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29274 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29496 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29514 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29516 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29524 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29528 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29535 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29544 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29551 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29558 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29586 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29587 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29591 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29603 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29617 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29679 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29712 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29800 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29813 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29850 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29852 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29854 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29857 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29864 | 1 | — | 0440-everyday-calculations.js |
| grown | 29867 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29869 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29948 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29950 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29989 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29996 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29998 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29999 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30001 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30001 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30003 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30005 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30008 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30012 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30012 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30014 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30015 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30016 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30018 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30020 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30033 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30037 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30038 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30042 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30101 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30111 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30121 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30219 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30293 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30342 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30419 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30463 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30473 | 55 | — | 0445-everyday-calculations-2.js |
| eraOf | 30532 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30539 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30541 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30561 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30562 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30563 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30565 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30568 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30569 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30615 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30630 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30634 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30640 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30646 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30693 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30709 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30711 | 5 | — | 0460-statistics-1.js |
| statNum | 30717 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30732 | 5 | — | 0460-statistics-1.js |
| statVal | 30741 | 4 | — | 0460-statistics-1.js |
| statPlain | 30753 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30764 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30776 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30788 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30801 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30808 | 4 | — | 0460-statistics-1.js |
| statMedian | 30818 | 1 | — | 0460-statistics-1.js |
| statSum | 30822 | 5 | — | 0460-statistics-1.js |
| statOne | 30828 | 17 | — | 0460-statistics-1.js |
| allSame | 30848 | 1 | — | 0460-statistics-1.js |
| statLine | 30851 | 17 | — | 0460-statistics-1.js |
| statR2 | 30870 | 10 | — | 0460-statistics-1.js |
| statModels | 30881 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30998 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31012 | 1 | — | 0460-statistics-1.js |
| notePut | 31013 | 1 | — | 0460-statistics-1.js |
| noteSum | 31014 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31015 | 21 | — | 0460-statistics-1.js |
| slipKey | 31064 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31066 | 155 | — | 0460-statistics-1.js |
| importDecode | 31236 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31254 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31275 | 7 | — | 0460-statistics-1.js |
| importParse | 31283 | 33 | — | 0460-statistics-1.js |
| importFailText | 31316 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31327 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31342 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31418 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31442 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31448 | 2 | — | 0460-statistics-1.js |
| noteWord | 31452 | 1 | — | 0460-statistics-1.js |
| noteUses | 31454 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31468 | 683 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32156 | 9 | — | 0460-statistics-1.js |
| DISTS | 32166 | 7 | — | 0460-statistics-1.js |
| distCheck | 32175 | 7 | — | 0460-statistics-1.js |
| distPdf | 32183 | 14 | — | 0460-statistics-1.js |
| distMoments | 32218 | 7 | — | 0470-statistics-2.js |
| distRange | 32225 | 8 | — | 0470-statistics-2.js |
| distExpr | 32239 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32256 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32299 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32327 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32343 | 8 | — | 0470-statistics-2.js |
| tickNum | 32351 | 1 | — | 0470-statistics-2.js |
| binStep | 32355 | 10 | — | 0470-statistics-2.js |
| statPoly | 32366 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32387 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32389 | 1 | — | 0470-statistics-2.js |
| statsNow | 32395 | 1 | — | 0470-statistics-2.js |
| statsWith | 32402 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32414 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32437 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32451 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33201 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33205 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33206 | 1 | — | 0470-statistics-2.js |
| unitKind | 33217 | 1 | — | 0470-statistics-2.js |
| convUnits | 33220 | 1 | — | 0470-statistics-2.js |
| unitShort | 33222 | 1 | — | 0470-statistics-2.js |
| unitName | 33224 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33226 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33227 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33229 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33231 | 4 | — | 0470-statistics-2.js |
| plainText | 33241 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33243 | 6 | — | 0470-statistics-2.js |
| currencySign | 33250 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33255 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33257 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33260 | 1 | — | 0470-statistics-2.js |
| unitParts | 33262 | 12 | — | 0470-statistics-2.js |
| unitFind | 33275 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33289 | 33 | — | 0470-statistics-2.js |
| openConverter | 33324 | 5 | — | 0470-statistics-2.js |
| convertPane | 33336 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33343 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33796 | 1 | — | 0480-tools-1.js |
| toolMatches | 33797 | 6 | — | 0480-tools-1.js |
| toolTexts | 33808 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33821 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33830 | 4 | — | 0480-tools-1.js |
| toolMoment | 33839 | 1 | — | 0480-tools-1.js |
| toolCopy | 33840 | 1 | — | 0480-tools-1.js |
| toolKeep | 33841 | 1 | — | 0480-tools-1.js |
| toolMemo | 33843 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33844 | 1 | — | 0480-tools-1.js |
| itApi | 33845 | 8 | — | 0480-tools-1.js |
| loadCAD | 33854 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33860 | 4 | — | 0480-tools-1.js |
| cadApi | 33864 | 12 | — | 0480-tools-1.js |
| openCAD | 33876 | 4 | — | 0480-tools-1.js |
| pickCad | 33882 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33907 | 8 | — | 0480-tools-1.js |
| cadArrived | 33915 | 26 | — | 0480-tools-1.js |
| loadAR | 33942 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33945 | 4 | — | 0480-tools-1.js |
| arApi | 33951 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33958 | 3 | — | 0480-tools-1.js |
| loadTech | 33964 | 4 | — | 0480-tools-1.js |
| jsonOf | 33968 | 1 | — | 0480-tools-1.js |
| techApi | 33969 | 23 | — | 0480-tools-1.js |
| openTech | 33992 | 3 | — | 0480-tools-1.js |
| openToolLine | 33996 | 1 | — | 0480-tools-1.js |
| itKindOf | 34001 | 15 | — | 0480-tools-1.js |
| itWork | 34016 | 4 | — | 0480-tools-1.js |
| itPreview | 34021 | 8 | — | 0480-tools-1.js |
| itCommit | 34030 | 11 | — | 0480-tools-1.js |
| updateItBand | 34044 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34060 | 3 | — | 0480-tools-1.js |
| useTool | 34063 | 11 | — | 0480-tools-1.js |
| toolRow | 34074 | 5 | — | 0480-tools-1.js |
| openTools | 34079 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34145 | 2 | — | 0480-tools-1.js |
| PV | 34148 | 23 | — | 0480-tools-1.js |
| PHYS | 34173 | 144 | — | 0480-tools-1.js |
| sigDigits | 34318 | 8 | — | 0480-tools-1.js |
| sigRound | 34328 | 13 | — | 0480-tools-1.js |
| unitShow | 34342 | 1 | — | 0480-tools-1.js |
| supNum | 34343 | 1 | — | 0480-tools-1.js |
| unitDim | 34346 | 8 | — | 0480-tools-1.js |
| closedExpr | 34357 | 1 | — | 0480-tools-1.js |
| physValue | 34358 | 16 | — | 0480-tools-1.js |
| physParse | 34375 | 6 | — | 0480-tools-1.js |
| physSolve | 34387 | 47 | — | 0480-tools-1.js |
| openPhysicsTool | 34434 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34631 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34632 | 1 | — | 0480-tools-1.js |
| prRng | 34635 | 5 | — | 0480-tools-1.js |
| prGcd | 34640 | 1 | — | 0480-tools-1.js |
| prQ | 34641 | 1 | — | 0480-tools-1.js |
| prQtext | 34642 | 1 | — | 0480-tools-1.js |
| prPoly | 34645 | 9 | — | 0480-tools-1.js |
| prMake | 34655 | 75 | — | 0480-tools-1.js |
| prSteps | 34731 | 1 | — | 0480-tools-1.js |
| prAsk | 34732 | 6 | — | 0480-tools-1.js |
| prAnswer | 34739 | 8 | — | 0480-tools-1.js |
| prParts | 34748 | 7 | — | 0480-tools-1.js |
| prJudge | 34756 | 23 | — | 0480-tools-1.js |
| prHint | 34780 | 11 | — | 0480-tools-1.js |
| prRedo | 34791 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34792 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34793 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34797 | 2 | — | 0480-tools-1.js |
| prIsIT | 34799 | 1 | — | 0480-tools-1.js |
| prSub | 34800 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34801 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34802 | 76 | — | 0480-tools-1.js |
| prAskIT | 34878 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34904 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34916 | 18 | — | 0480-tools-1.js |
| prHintIT | 34935 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34963 | 32 | — | 0480-tools-1.js |
| itGoName | 35111 | 6 | — | 0490-tools-2.js |
| itGo | 35117 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35122 | 23 | — | 0490-tools-2.js |
| openITIndex | 35145 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35159 | 13 | — | 0490-tools-2.js |
| prPrint | 35172 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35182 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35292 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35376 | 1 | — | 0490-tools-2.js |
| cardOf | 35385 | 1 | — | 0490-tools-2.js |
| levelName | 35386 | 1 | — | 0490-tools-2.js |
| openLearn | 35387 | 30 | — | 0490-tools-2.js |
| cardGraph | 35418 | 37 | — | 0490-tools-2.js |
| cardExample | 35459 | 18 | — | 0490-tools-2.js |
| cardSection | 35477 | 1 | — | 0490-tools-2.js |
| symLearned | 35494 | 1 | — | 0490-tools-2.js |
| symDictInto | 35495 | 25 | — | 0490-tools-2.js |
| symExample | 35524 | 7 | — | 0490-tools-2.js |
| symSlider | 35532 | 28 | — | 0490-tools-2.js |
| openSymCard | 35561 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35588 | 33 | — | 0490-tools-2.js |
| openCard | 35622 | 34 | — | 0490-tools-2.js |
| autoArgs | 35657 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35658 | 27 | — | 0490-tools-2.js |
| keyWhere | 35689 | 8 | — | 0490-tools-2.js |
| howShown | 35697 | 1 | — | 0490-tools-2.js |
| howGo | 35698 | 1 | — | 0490-tools-2.js |
| howRow | 35699 | 9 | — | 0490-tools-2.js |
| cardForLine | 35709 | 24 | — | 0490-tools-2.js |
| cardKeys | 35734 | 1 | — | 0490-tools-2.js |
| cardHow | 35739 | 7 | — | 0490-tools-2.js |
| lsE | 35747 | 1 | — | 0490-tools-2.js |
| lsS | 35748 | 1 | — | 0490-tools-2.js |
| ownText | 35750 | 1 | — | 0490-tools-2.js |
| lessonFill | 35761 | 10 | — | 0490-tools-2.js |
| prHow | 35773 | 1 | — | 0490-tools-2.js |
| unitSheet | 35776 | 10 | — | 0490-tools-2.js |
| newestLine | 35789 | 1 | — | 0490-tools-2.js |
| openToolId | 35790 | 1 | — | 0490-tools-2.js |
| open3dTry | 35791 | 7 | — | 0490-tools-2.js |
| needLine | 35798 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35799 | 36 | — | 0490-tools-2.js |
| openAppCard | 35835 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35854 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35859 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35867 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35879 | 8 | — | 0500-lists.js |
| openLists | 35887 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35911 | 2 | — | 0510-result-actions.js |
| copyActs | 35913 | 1 | — | 0510-result-actions.js |
| valueSheet | 35914 | 6 | — | 0510-result-actions.js |
| resultSheet | 35928 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35941 | 7 | — | 0510-result-actions.js |
| keepResult | 35955 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36130 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36338 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36381 | 1 | — | 0520-settings.js |
| updateChips | 36382 | 12 | — | 0520-settings.js |
| fitBar | 36402 | 6 | — | 0520-settings.js |
| fitEntry | 36427 | 27 | — | 0520-settings.js |
| fieldInSight | 36456 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36466 | 10 | — | 0520-settings.js |
| precisionOther | 36477 | 6 | — | 0520-settings.js |
| cycle | 36483 | 7 | — | 0520-settings.js |
| quickNow | 36494 | 1 | — | 0520-settings.js |
| quickSheet | 36495 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36517 | 6 | — | 0520-settings.js |
| saveSettings | 36528 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36546 | 5 | — | 0530-about.js |
| shareApp | 36552 | 6 | — | 0530-about.js |
| sendFeedback | 36560 | 9 | — | 0530-about.js |
| openAbout | 36569 | 51 | — | 0530-about.js |
| loadLicenses | 36621 | 10 | — | 0530-about.js |
| openLicenses | 36631 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36660 | 1 | — | 0540-pro.js |
| proPrompt | 36666 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36703 | 5 | — | 0540-pro.js |
| openTerms | 36711 | 1 | — | 0540-pro.js |
| cautionLine | 36717 | 4 | — | 0540-pro.js |
| joinSentences | 36722 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36727 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36739 | 1 | — | 0540-pro.js |
| PRO_LINE | 36741 | 24 | — | 0540-pro.js |
| PRO_INFO | 36766 | 32 | — | 0540-pro.js |
| proFeatures | 36802 | 7 | — | 0540-pro.js |
| proIco | 36832 | 6 | — | 0540-pro.js |
| freeFeatures | 36839 | 6 | — | 0540-pro.js |
| openPro | 36845 | 7 | — | 0540-pro.js |
| proStrip | 36856 | 18 | — | 0540-pro.js |
| fillPro | 36874 | 78 | — | 0540-pro.js |
| buyPro | 36952 | 4 | — | 0540-pro.js |
| restorePro | 36956 | 5 | — | 0540-pro.js |
| proChanged | 36962 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36978 | 30 | — | 0550-export.js |
| plainNumber | 37013 | 4 | — | 0550-export.js |
| clearHistImport | 37025 | 4 | histImport | 0550-export.js |
| importHistory | 37029 | 6 | histImport | 0550-export.js |
| csvContext | 37050 | 6 | — | 0550-export.js |
| readContext | 37056 | 13 | — | 0550-export.js |
| mapSnapshot | 37069 | 1 | — | 0550-export.js |
| fitFormOk | 37074 | 1 | — | 0550-export.js |
| histArith | 37075 | 1 | — | 0550-export.js |
| histValueOk | 37076 | 1 | — | 0550-export.js |
| saysExact | 37079 | 1 | — | 0550-export.js |
| keptValueOk | 37080 | 1 | — | 0550-export.js |
| histDec | 37088 | 1 | — | 0550-export.js |
| histKindCell | 37096 | 1 | — | 0550-export.js |
| histValueCell | 37104 | 1 | — | 0550-export.js |
| histSolFits | 37107 | 9 | — | 0550-export.js |
| histValueFits | 37119 | 21 | — | 0550-export.js |
| histToolFromFile | 37144 | 15 | — | 0550-export.js |
| exprForm | 37163 | 1 | — | 0550-export.js |
| histKeyExpr | 37164 | 1 | — | 0550-export.js |
| histFromComma | 37166 | 7 | — | 0550-export.js |
| histFromFile | 37177 | 6 | — | 0550-export.js |
| histExprFromFile | 37186 | 4 | — | 0550-export.js |
| histMinute | 37192 | 1 | — | 0550-export.js |
| histFileSame | 37205 | 23 | — | 0550-export.js |
| histAnswerKey | 37231 | 6 | — | 0550-export.js |
| histSameLine | 37240 | 2 | — | 0550-export.js |
| renumberRead | 37246 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37261 | 6 | — | 0550-export.js |
| parseHistoryFile | 37268 | 94 | — | 0550-export.js |
| histCsvKey | 37387 | 1 | — | 0550-export.js |
| readHistoryFile | 37396 | 85 | histPinned | 0550-export.js |
| historyFileText | 37485 | 1 | — | 0550-export.js |
| exportHistory | 37488 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37519 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37524 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37532 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37542 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37548 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37557 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37575 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37605 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37628 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37635 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37672 | 7 | — | 0570-back-pause.js |
| resetKeys | 37683 | 5 | — | 0570-back-pause.js |
| resetSheet | 37688 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37713 | 12 | — | 0570-back-pause.js |
| undoReady | 37727 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37731 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37733 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37736 | 7 | — | 0570-back-pause.js |
| resetAll | 37743 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37773 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37782 | 23 | — | 0570-back-pause.js |
| defsOf | 37805 | 1 | — | 0570-back-pause.js |
| namesGone | 37807 | 10 | — | 0570-back-pause.js |
| putBackLater | 37820 | 7 | — | 0570-back-pause.js |
| lostSheet | 37829 | 10 | — | 0570-back-pause.js |
| resetUndo | 37839 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37900 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37909 | 4 | — | 0570-back-pause.js |
| plainObj | 37913 | 1 | — | 0570-back-pause.js |
| keptInner | 37915 | 1 | — | 0570-back-pause.js |
| nameOk | 37917 | 1 | — | 0570-back-pause.js |
| textOk | 37918 | 1 | — | 0570-back-pause.js |
| defVarOk | 37919 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37920 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37923 | 2 | — | 0570-back-pause.js |
| backupValue | 37926 | 57 | — | 0570-back-pause.js |
| backupCheck | 37986 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38035 | 4 | — | 0570-back-pause.js |
| utf8Size | 38060 | 10 | — | 0570-back-pause.js |
| megabytes | 38070 | 1 | — | 0570-back-pause.js |
| groupedInt | 38071 | 1 | — | 0570-back-pause.js |
| backupOver | 38073 | 35 | — | 0570-back-pause.js |
| backupData | 38109 | 24 | — | 0570-back-pause.js |
| backupExport | 38133 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38170 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38184 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38202 | 13 | — | 0570-back-pause.js |
| backupArrived | 38216 | 7 | — | 0570-back-pause.js |
| backupSheet | 38224 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38254 | 1 | — | 0570-back-pause.js |
| defineEach | 38256 | 13 | — | 0570-back-pause.js |
| backupApply | 38269 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38320 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38321 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38354 | 3 | — | 0580-boot.js |
| activeSkin | 38357 | 1 | — | 0580-boot.js |
| skinFace | 38359 | 6 | — | 0580-boot.js |
| openSettingAt | 38366 | 8 | — | 0580-boot.js |
| openThemes | 38375 | 5 | — | 0580-boot.js |
| closeSkinTip | 38385 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38386 | 21 | skinTip | 0580-boot.js |
| tellBars | 38410 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38420 | 7 | — | 0580-boot.js |
| addKeyHint | 38428 | 4 | — | 0580-boot.js |
| syncKeyHints | 38432 | 6 | — | 0580-boot.js |
| fitKeyHints | 38440 | 13 | — | 0580-boot.js |
| applyTheme | 38454 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38485 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38510 | 19 | — | 0580-boot.js |
| chooseLanguage | 38532 | 5 | — | 0580-boot.js |
| langAutoLabel | 38538 | 5 | — | 0580-boot.js |
| langAutoNote | 38543 | 1 | — | 0580-boot.js |
| setLanguage | 38544 | 25 | — | 0580-boot.js |
| boot | 38593 | 29 | — | 0580-boot.js |
| startupMark | 38627 | 8 | — | 0580-boot.js |
| startEngine | 38635 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
