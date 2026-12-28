# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,431、ページの関数の一番上の関数 1,807、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24821 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33011 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32029 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26241 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5800 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33934 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24565 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27696 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29832 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14891 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36793 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18273 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26911 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23650 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9776 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20956 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35085 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22643 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21728 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18496 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12294 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23442 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31622 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28125 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19060 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34780 | 146 | tools | 0480-tools-1.js |
| revShells | 17752 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18016 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5096 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15595 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12464 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1899 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2894 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1720 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11518 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1906 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2399 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28306 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8889 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2861 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28419 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31901 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1903 | 58 | 2 | keepLine, releaseKept |
| histSel | 1880 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1908 | 8 | 2 | liveCell, liveCellOff |
| page | 2190 | 8 | 2 | setPage, settingsChanged |
| sugData | 13633 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1882 | 5 | 2 | memAdd, memOp |
| backupTip | 38993 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1880 | 4 | 2 | closeNews, showNews |
| fromBand | 1909 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5722 | 4 | 2 | commit, commitWork |
| stopping | 5722 | 4 | 2 | commit, commitWork |
| ansLater | 573 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39058 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 351 | 2 | 2 | hideToast, toast |
| histQuery | 1880 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1908 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1979 | 2 | 2 | autoFold, foldKeys |
| refitT | 872 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 959 | 1 | 2 | openSettings, saveSettings |
| livePending | 1907 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3638 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5722 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12953 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13633 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37687 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38301 | 1 | 2 | fileSaved, saveText |
| S | 922 | 81 | 1 | openSettings |
| NF | 991 | 46 | 1 | applyNumFmt |
| commaMode | 991 | 30 | 1 | applyNumFmt |
| engineReady | 3638 | 11 | 1 | startEngine |
| ansNos | 1738 | 10 | 1 | setAnsNos |
| PRO | 1278 | 6 | 1 | proChanged |
| dualKeys | 2399 | 6 | 1 | applyDualKeys |
| keysFolded | 2443 | 6 | 1 | foldKeys |
| rpnKeys | 2354 | 5 | 1 | buildKeypad |
| histTouching | 1922 | 4 | 1 | histTouchEnd |
| digitsSeen | 29248 | 4 | 1 | digitsMark |
| histReveal | 1912 | 3 | 1 | revealHistLine |
| pinch | 2039 | 3 | 1 | bindPinch |
| engineName | 37199 | 3 | 1 | startEngine |
| ansFromPage | 583 | 2 | 1 | setAnsFromPage |
| liveRes | 1907 | 2 | 1 | showPreview |
| progEl | 2571 | 2 | 1 | progBand |
| rpnEl | 2771 | 2 | 1 | rpnPaint |
| previewTimer | 3638 | 2 | 1 | exprChanged |
| busyTimer | 5722 | 2 | 1 | commitWork |
| flashTimer | 6093 | 2 | 1 | flashRecorded |
| iRad | 16006 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 344 | 1 | — | 0020-helpers.js |
| vibrate | 349 | 1 | — | 0020-helpers.js |
| toast | 354 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 383 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 388 | 7 | toastTimer | 0020-helpers.js |
| copyText | 397 | 4 | — | 0020-helpers.js |
| openUrl | 401 | 4 | — | 0020-helpers.js |
| manualLang | 415 | 1 | — | 0020-helpers.js |
| manualUrl | 416 | 1 | — | 0020-helpers.js |
| manualPdf | 417 | 1 | — | 0020-helpers.js |
| loadManual | 418 | 11 | — | 0020-helpers.js |
| openManualWeb | 430 | 4 | — | 0020-helpers.js |
| openManual | 435 | 13 | — | 0020-helpers.js |
| renderManual | 448 | 33 | — | 0020-helpers.js |
| manualGo | 481 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 539 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 589 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 850 | 1 | — | 0040-settings.js |
| clampText | 851 | 1 | — | 0040-settings.js |
| textFactor | 852 | 1 | — | 0040-settings.js |
| textScale | 853 | 1 | — | 0040-settings.js |
| histScale | 854 | 1 | — | 0040-settings.js |
| wrapMode | 862 | 1 | — | 0040-settings.js |
| wrapChars | 863 | 1 | — | 0040-settings.js |
| applyWrap | 864 | 5 | — | 0040-settings.js |
| applyTextSize | 874 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 890 | 5 | refitT | 0040-settings.js |
| setTextFactor | 897 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 973 | 4 | — | 0050-number-format.js |
| localeFormat | 980 | 11 | — | 0050-number-format.js |
| groupLike | 998 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1013 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1053 | 14 | — | 0050-number-format.js |
| isDigit | 1067 | 1 | — | 0050-number-format.js |
| ungroupDots | 1073 | 5 | — | 0050-number-format.js |
| unApart | 1081 | 1 | — | 0050-number-format.js |
| toInternal | 1082 | 12 | — | 0050-number-format.js |
| basedPoint | 1095 | 1 | — | 0050-number-format.js |
| toDisplay | 1100 | 1 | — | 0050-number-format.js |
| answerDisplay | 1102 | 1 | — | 0050-number-format.js |
| withSigns | 1103 | 7 | — | 0050-number-format.js |
| displayed | 1110 | 8 | — | 0050-number-format.js |
| mathSource | 1135 | 13 | — | 0050-number-format.js |
| commaMath | 1149 | 17 | — | 0050-number-format.js |
| decSign | 1167 | 1 | — | 0050-number-format.js |
| digitSpaces | 1179 | 27 | — | 0050-number-format.js |
| groupedRun | 1209 | 11 | — | 0050-number-format.js |
| barsProblem | 1223 | 5 | — | 0050-number-format.js |
| formatProblem | 1229 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1279 | 8 | — | 0060-pro.js |
| proOffered | 1287 | 1 | — | 0060-pro.js |
| hasPro | 1288 | 1 | — | 0060-pro.js |
| proGate | 1359 | 6 | — | 0060-pro.js |
| maxPrecision | 1365 | 1 | — | 0060-pro.js |
| try3dLeft | 1375 | 4 | — | 0060-pro.js |
| can3d | 1379 | 1 | — | 0060-pro.js |
| may3d | 1381 | 1 | — | 0060-pro.js |
| open3dOk | 1383 | 6 | — | 0060-pro.js |
| startTry3d | 1389 | 6 | — | 0060-pro.js |
| endTry3d | 1396 | 7 | — | 0060-pro.js |
| showTry3d | 1403 | 1 | — | 0060-pro.js |
| trycadLeft | 1408 | 1 | — | 0060-pro.js |
| trycadMark | 1412 | 1 | — | 0060-pro.js |
| trycadWasOn | 1413 | 1 | — | 0060-pro.js |
| cadOk | 1414 | 12 | — | 0060-pro.js |
| endTrycad | 1426 | 6 | — | 0060-pro.js |
| left3d | 1434 | 6 | — | 0060-pro.js |
| reviewApi | 1464 | 4 | — | 0060-pro.js |
| reviewRec | 1468 | 1 | — | 0060-pro.js |
| installTime | 1476 | 6 | — | 0060-pro.js |
| reviewWhy | 1483 | 22 | — | 0060-pro.js |
| reviewMoment | 1506 | 6 | — | 0060-pro.js |
| askReview | 1512 | 6 | — | 0060-pro.js |
| reviewNote | 1518 | 1 | — | 0060-pro.js |
| noteUse | 1524 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1529 | 9 | — | 0060-pro.js |
| reviewDone | 1539 | 7 | — | 0060-pro.js |
| decimalsOnly | 1553 | 1 | — | 0060-pro.js |
| withFraction | 1555 | 1 | — | 0060-pro.js |
| optsFor | 1556 | 4 | — | 0060-pro.js |
| addNotes | 1563 | 4 | — | 0060-pro.js |
| exactBeside | 1570 | 4 | — | 0060-pro.js |
| plainerForms | 1574 | 19 | — | 0060-pro.js |
| engineOpts | 1593 | 7 | — | 0060-pro.js |
| timeLimit | 1625 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1643 | 14 | — | 0070-history.js |
| histLineCheck | 1685 | 16 | — | 0070-history.js |
| validAnsNo | 1701 | 1 | — | 0070-history.js |
| histNoOf | 1719 | 1 | — | 0070-history.js |
| numberLines | 1722 | 6 | histNo | 0070-history.js |
| ansSkip | 1737 | 1 | — | 0070-history.js |
| setAnsNos | 1746 | 4 | ansNos | 0070-history.js |
| ansOf | 1752 | 13 | — | 0070-history.js |
| ansFollowHistory | 1767 | 9 | — | 0070-history.js |
| ansOfNow | 1777 | 7 | — | 0070-history.js |
| keepAsAns | 1786 | 15 | — | 0070-history.js |
| ansAgain | 1801 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1824 | 6 | — | 0070-history.js |
| ansNowAt | 1831 | 6 | — | 0070-history.js |
| toAsk | 1852 | 1 | — | 0070-history.js |
| askUses | 1853 | 16 | — | 0070-history.js |
| saveHistoryNow | 1870 | 1 | — | 0070-history.js |
| trimHistory | 1873 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1933 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1939 | 1 | — | 0080-elements-1.js |
| histUser | 1940 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1941 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1967 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1982 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1993 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2015 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2021 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2040 | 1 | — | 0080-elements-1.js |
| pinchApply | 2043 | 9 | — | 0080-elements-1.js |
| freezeLong | 2056 | 9 | — | 0080-elements-1.js |
| thawLong | 2065 | 1 | — | 0080-elements-1.js |
| bindPinch | 2066 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2176 | 1 | — | 0080-elements-1.js |
| makeKey | 2215 | 46 | — | 0080-elements-1.js |
| bindPress | 2264 | 25 | — | 0080-elements-1.js |
| openVarPop | 2292 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2304 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2310 | 1 | — | 0080-elements-1.js |
| symPage | 2314 | 23 | — | 0080-elements-1.js |
| symFields | 2338 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2355 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2401 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2424 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2425 | 12 | — | 0080-elements-1.js |
| foldKeys | 2444 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2460 | 35 | — | 0080-elements-1.js |
| setPage | 2495 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2508 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2521 | 9 | — | 0080-elements-1.js |
| progOn | 2541 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2542 | 4 | — | 0080-elements-1.js |
| progType | 2547 | 7 | — | 0080-elements-1.js |
| progInt | 2555 | 5 | — | 0080-elements-1.js |
| progParts | 2560 | 11 | — | 0080-elements-1.js |
| progBand | 2572 | 10 | progEl | 0080-elements-1.js |
| progSave | 2582 | 1 | — | 0080-elements-1.js |
| rpnClean | 2598 | 10 | — | 0080-elements-1.js |
| rpnItem | 2609 | 8 | — | 0080-elements-1.js |
| rpnLine | 2618 | 1 | — | 0080-elements-1.js |
| rpnFill | 2620 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2627 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2634 | 1 | — | 0080-elements-1.js |
| rpnSave | 2636 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2637 | 1 | — | 0080-elements-1.js |
| rpnKey | 2641 | 7 | — | 0080-elements-1.js |
| rpnArg | 2651 | 14 | — | 0080-elements-1.js |
| rpnWork | 2668 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2678 | 1 | — | 0080-elements-1.js |
| rpnTake | 2679 | 16 | — | 0080-elements-1.js |
| rpnOp | 2695 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2720 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2731 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2742 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2748 | 7 | — | 0080-elements-1.js |
| rpnShown | 2759 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2772 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2801 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2804 | 6 | — | 0080-elements-1.js |
| progRefresh | 2811 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2816 | 37 | — | 0080-elements-1.js |
| offerUndo | 2862 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2867 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2885 | 6 | — | 0080-elements-1.js |
| nfOpts | 2895 | 1 | — | 0080-elements-1.js |
| tgt | 2899 | 1 | — | 0080-elements-1.js |
| boxed | 2899 | 1 | — | 0080-elements-1.js |
| targetChanged | 2902 | 1 | — | 0080-elements-1.js |
| boxSelected | 2904 | 1 | — | 0080-elements-1.js |
| stepOver | 2906 | 1 | — | 0080-elements-1.js |
| insert | 2907 | 34 | — | 0080-elements-1.js |
| naturalKey | 2946 | 17 | — | 0080-elements-1.js |
| naturalMove | 2965 | 11 | — | 0080-elements-1.js |
| mlOn | 2984 | 1 | — | 0080-elements-1.js |
| mlSetup | 2995 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3026 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3028 | 1 | — | 0080-elements-1.js |
| mlFromField | 3032 | 22 | — | 0080-elements-1.js |
| mlPlain | 3054 | 5 | — | 0080-elements-1.js |
| mlChanged | 3061 | 9 | — | 0080-elements-1.js |
| mlText | 3070 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3071 | 2 | — | 0080-elements-1.js |
| mlWords | 3074 | 5 | — | 0080-elements-1.js |
| mlInsert | 3080 | 14 | — | 0080-elements-1.js |
| mlAction | 3095 | 8 | — | 0080-elements-1.js |
| action | 3103 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3193 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3312 | 14 | — | 0080-elements-1.js |
| autosize | 3326 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3348 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3355 | 15 | — | 0080-elements-1.js |
| revealX | 3370 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3393 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3428 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3429 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3465 | 1 | — | 0086-key-modes.js |
| kmParen | 3467 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3473 | 5 | — | 0086-key-modes.js |
| kmBuild | 3478 | 12 | — | 0086-key-modes.js |
| firstModes | 3491 | 5 | — | 0086-key-modes.js |
| kmTitle | 3511 | 1 | — | 0086-key-modes.js |
| kmChoose | 3512 | 5 | — | 0086-key-modes.js |
| kmSet | 3517 | 4 | — | 0086-key-modes.js |
| kmSync | 3522 | 23 | — | 0086-key-modes.js |
| kmLeave | 3546 | 1 | — | 0086-key-modes.js |
| focusExpr | 3547 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3561 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3580 | 9 | — | 0090-elements-2.js |
| givenExpr | 3596 | 32 | — | 0090-elements-2.js |
| normalizeField | 3628 | 7 | — | 0090-elements-2.js |
| noteField | 3645 | 9 | — | 0090-elements-2.js |
| stepField | 3654 | 13 | — | 0090-elements-2.js |
| syncTyping | 3669 | 1 | — | 0090-elements-2.js |
| exprChanged | 3670 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3691 | 1 | — | 0090-elements-2.js |
| asRead | 3692 | 1 | — | 0090-elements-2.js |
| treeProblem | 3694 | 26 | — | 0090-elements-2.js |
| isOpen | 3721 | 1 | — | 0090-elements-2.js |
| updateMathView | 3725 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3758 | 9 | — | 0090-elements-2.js |
| mathMarks | 3770 | 9 | — | 0090-elements-2.js |
| naturalSource | 3785 | 8 | — | 0090-elements-2.js |
| revealAt | 3793 | 10 | — | 0090-elements-2.js |
| revealIn | 3804 | 5 | — | 0090-elements-2.js |
| inputNotes | 3855 | 72 | — | 0090-elements-2.js |
| withNotes | 3929 | 10 | — | 0090-elements-2.js |
| previewFor | 3941 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3966 | 9 | — | 0090-elements-2.js |
| previewRefs | 3978 | 9 | — | 0090-elements-2.js |
| stopPreview | 3989 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3990 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4029 | 17 | — | 0090-elements-2.js |
| resultOf | 4048 | 1 | — | 0090-elements-2.js |
| shownText | 4049 | 6 | — | 0090-elements-2.js |
| displayResult | 4055 | 7 | — | 0090-elements-2.js |
| typedAgain | 4066 | 5 | — | 0090-elements-2.js |
| copyResultText | 4071 | 5 | — | 0090-elements-2.js |
| latexOf | 4079 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4113 | 20 | — | 0090-elements-2.js |
| ungroupText | 4135 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4141 | 4 | — | 0090-elements-2.js |
| resultText | 4145 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4156 | 40 | — | 0090-elements-2.js |
| supText | 4209 | 1 | — | 0090-elements-2.js |
| topApprox | 4211 | 13 | — | 0090-elements-2.js |
| answerWords | 4227 | 6 | — | 0090-elements-2.js |
| resultLines | 4234 | 7 | — | 0090-elements-2.js |
| hasUnits | 4242 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4250 | 7 | — | 0090-elements-2.js |
| numberNodes | 4260 | 41 | — | 0090-elements-2.js |
| plainInto | 4302 | 14 | — | 0090-elements-2.js |
| groupText | 4322 | 14 | — | 0090-elements-2.js |
| mathWords | 4340 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4404 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4435 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4472 | 7 | — | 0090-elements-2.js |
| showResult | 4479 | 20 | — | 0090-elements-2.js |
| showReply | 4499 | 1 | — | 0090-elements-2.js |
| fitLines | 4502 | 34 | — | 0090-elements-2.js |
| isMathWord | 4539 | 1 | — | 0090-elements-2.js |
| mathResult | 4542 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4753 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4754 | 6 | — | 0090-elements-2.js |
| argName | 4840 | 8 | — | 0090-elements-2.js |
| argNames | 4848 | 1 | — | 0090-elements-2.js |
| kindText | 4849 | 7 | — | 0090-elements-2.js |
| localMessage | 4858 | 16 | — | 0090-elements-2.js |
| sayable | 4882 | 1 | — | 0090-elements-2.js |
| POLE | 4883 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4884 | 1 | — | 0090-elements-2.js |
| typedCall | 4886 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4890 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4901 | 1 | — | 0100-giac-1.js |
| casKind | 4905 | 4 | — | 0100-giac-1.js |
| lateReply | 4909 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4911 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4924 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4925 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4935 | 7 | — | 0100-giac-1.js |
| casHint | 4943 | 13 | — | 0100-giac-1.js |
| casLoad | 4959 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4963 | 9 | — | 0100-giac-1.js |
| casFailText | 4974 | 1 | — | 0100-giac-1.js |
| casPlain | 4981 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4982 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4987 | 6 | — | 0100-giac-1.js |
| casChecks | 4996 | 1 | — | 0100-giac-1.js |
| casSame | 4997 | 1 | — | 0100-giac-1.js |
| casClose | 4997 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4998 | 1 | — | 0100-giac-1.js |
| casCheck | 4998 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5005 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5035 | 21 | — | 0100-giac-1.js |
| casAngled | 5061 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5067 | 16 | — | 0100-giac-1.js |
| casSigned | 5086 | 9 | — | 0100-giac-1.js |
| casTry | 5096 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5244 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5267 | 65 | — | 0100-giac-1.js |
| whyNone | 5333 | 6 | — | 0100-giac-1.js |
| topArgs | 5340 | 10 | — | 0100-giac-1.js |
| orderNote | 5352 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5355 | 1 | — | 0100-giac-1.js |
| engineForm | 5356 | 1 | — | 0100-giac-1.js |
| exactAgain | 5367 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5378 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5416 | 15 | — | 0100-giac-1.js |
| quantityName | 5431 | 1 | — | 0100-giac-1.js |
| dimText | 5433 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5445 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5455 | 11 | — | 0100-giac-1.js |
| targetOf | 5467 | 19 | — | 0100-giac-1.js |
| dimSum | 5487 | 1 | — | 0100-giac-1.js |
| powersOf | 5488 | 1 | — | 0100-giac-1.js |
| sourceOf | 5490 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5509 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5510 | 1 | — | 0100-giac-1.js |
| otherKind | 5511 | 1 | — | 0100-giac-1.js |
| nearKind | 5514 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5572 | 25 | — | 0100-giac-1.js |
| showPreview | 5605 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5617 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5618 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5619 | 39 | — | 0100-giac-1.js |
| inchHint | 5661 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5675 | 1 | — | 0100-giac-1.js |
| symbolNote | 5678 | 21 | — | 0100-giac-1.js |
| inNote | 5700 | 4 | — | 0100-giac-1.js |
| inchNote | 5704 | 10 | — | 0100-giac-1.js |
| cutMessage | 5715 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5737 | 1 | — | 0100-giac-1.js |
| fieldStep | 5738 | 1 | — | 0100-giac-1.js |
| later | 5739 | 1 | — | 0100-giac-1.js |
| waits | 5740 | 1 | — | 0100-giac-1.js |
| commit | 5761 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5780 | 5 | — | 0100-giac-1.js |
| unanswered | 5787 | 7 | — | 0100-giac-1.js |
| exactCame | 5797 | 3 | — | 0100-giac-1.js |
| commitWork | 5800 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6085 | 1 | — | 0100-giac-1.js |
| keptStale | 6086 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6090 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6094 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6104 | 12 | — | 0100-giac-1.js |
| keepLine | 6116 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6157 | 20 | — | 0100-giac-1.js |
| releaseKept | 6179 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6211 | 1 | — | 0100-giac-1.js |
| keptCut | 6218 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6269 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6294 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6327 | 16 | — | 0100-giac-1.js |
| definitionKept | 6345 | 23 | — | 0100-giac-1.js |
| definitionMade | 6368 | 11 | — | 0100-giac-1.js |
| setInput | 6379 | 12 | — | 0100-giac-1.js |
| hasAns | 6397 | 1 | — | 0110-giac-2.js |
| ansResolved | 6398 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6419 | 7 | — | 0110-giac-2.js |
| announce | 6451 | 7 | — | 0110-giac-2.js |
| formBoxes | 6484 | 1 | — | 0110-giac-2.js |
| cfRow | 6486 | 1 | — | 0110-giac-2.js |
| cfCol | 6487 | 1 | — | 0110-giac-2.js |
| cfOp | 6488 | 1 | — | 0110-giac-2.js |
| cfBig | 6489 | 1 | — | 0110-giac-2.js |
| cfT | 6490 | 1 | — | 0110-giac-2.js |
| cfLbl | 6491 | 1 | — | 0110-giac-2.js |
| textWidth | 6591 | 1 | — | 0110-giac-2.js |
| cfTeX | 6593 | 1 | — | 0110-giac-2.js |
| renderTeX | 6594 | 4 | — | 0110-giac-2.js |
| scanBox | 6602 | 11 | — | 0110-giac-2.js |
| boxText | 6614 | 5 | — | 0110-giac-2.js |
| asUnknown | 6622 | 5 | — | 0110-giac-2.js |
| formUnknown | 6630 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6632 | 9 | — | 0110-giac-2.js |
| formVar | 6642 | 5 | — | 0110-giac-2.js |
| formValue | 6647 | 10 | — | 0110-giac-2.js |
| eqNames | 6658 | 4 | — | 0110-giac-2.js |
| countEq | 6662 | 1 | — | 0110-giac-2.js |
| formProblems | 6664 | 36 | — | 0110-giac-2.js |
| formMissing | 6701 | 9 | — | 0110-giac-2.js |
| openForm | 6711 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6834 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6896 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6920 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6970 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6974 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7009 | 7 | — | 0110-giac-2.js |
| showCellPos | 7016 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7021 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7050 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7060 | 1 | — | 0110-giac-2.js |
| buildEquations | 7061 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7095 | 2 | — | 0110-giac-2.js |
| removeEquation | 7097 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7108 | 6 | — | 0110-giac-2.js |
| eqSide | 7115 | 5 | — | 0110-giac-2.js |
| solveExpr | 7120 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7134 | 4 | — | 0110-giac-2.js |
| closeForm | 7138 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7150 | 4 | — | 0110-giac-2.js |
| focusBox | 7157 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7166 | 11 | — | 0110-giac-2.js |
| formEnter | 7180 | 17 | — | 0110-giac-2.js |
| formChanged | 7197 | 68 | — | 0110-giac-2.js |
| revealResult | 7269 | 14 | — | 0110-giac-2.js |
| formInsert | 7284 | 17 | — | 0110-giac-2.js |
| formCalculate | 7301 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7334 | 8 | — | 0110-giac-2.js |
| formRestore | 7342 | 8 | — | 0110-giac-2.js |
| formRemember | 7351 | 19 | — | 0110-giac-2.js |
| keepDraft | 7373 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7378 | 5 | — | 0110-giac-2.js |
| formStep | 7384 | 14 | — | 0110-giac-2.js |
| formClear | 7398 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7409 | 23 | — | 0110-giac-2.js |
| matrixCells | 7433 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7443 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7456 | 8 | — | 0110-giac-2.js |
| tableIn | 7473 | 18 | — | 0110-giac-2.js |
| splitRow | 7491 | 1 | — | 0110-giac-2.js |
| pasteValue | 7507 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7515 | 10 | — | 0110-giac-2.js |
| pastedValues | 7526 | 7 | — | 0110-giac-2.js |
| pastedCells | 7534 | 8 | — | 0110-giac-2.js |
| pasteText | 7544 | 6 | — | 0110-giac-2.js |
| clipApi | 7553 | 1 | — | 0110-giac-2.js |
| clipShow | 7556 | 4 | — | 0110-giac-2.js |
| clipLook | 7560 | 8 | — | 0110-giac-2.js |
| clipPaste | 7568 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7581 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7650 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7659 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7688 | 27 | — | 0110-giac-2.js |
| parseBlock | 7716 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7730 | 21 | — | 0110-giac-2.js |
| formPaste | 7751 | 28 | — | 0110-giac-2.js |
| splitTop | 7781 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7792 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7835 | 9 | — | 0110-giac-2.js |
| hasX | 7850 | 1 | — | 0110-giac-2.js |
| r6 | 7851 | 1 | — | 0110-giac-2.js |
| eqVars | 7852 | 4 | — | 0110-giac-2.js |
| formGraphable | 7856 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7876 | 12 | — | 0110-giac-2.js |
| around | 7888 | 1 | — | 0110-giac-2.js |
| pairText | 7890 | 1 | — | 0110-giac-2.js |
| formGraph | 7891 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7975 | 11 | — | 0120-giac-3.js |
| plotSystem | 7987 | 15 | — | 0120-giac-3.js |
| matrixRows | 8013 | 15 | — | 0120-giac-3.js |
| graphRoute | 8028 | 39 | — | 0120-giac-3.js |
| graphOf | 8067 | 23 | — | 0120-giac-3.js |
| graphLabel | 8091 | 2 | — | 0120-giac-3.js |
| plottable | 8098 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8107 | 1 | — | 0120-giac-3.js |
| beforeClose | 8109 | 4 | — | 0120-giac-3.js |
| selectBox | 8115 | 17 | — | 0120-giac-3.js |
| firstPart | 8134 | 1 | — | 0120-giac-3.js |
| referenceParts | 8148 | 1 | — | 0120-giac-3.js |
| referenceText | 8149 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8150 | 1 | — | 0120-giac-3.js |
| lineRefs | 8152 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8153 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8180 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8202 | 1 | — | 0120-giac-3.js |
| asValue | 8205 | 1 | — | 0120-giac-3.js |
| refsPut | 8207 | 23 | — | 0120-giac-3.js |
| putAns | 8236 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8247 | 1 | — | 0120-giac-3.js |
| isOwnName | 8258 | 1 | — | 0120-giac-3.js |
| ansApart | 8259 | 1 | — | 0120-giac-3.js |
| ansFixed | 8260 | 12 | — | 0120-giac-3.js |
| ansNot | 8272 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8286 | 1 | — | 0120-giac-3.js |
| hasConstant | 8319 | 4 | — | 0120-giac-3.js |
| rowValue | 8324 | 9 | — | 0120-giac-3.js |
| wrapValue | 8338 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8341 | 7 | — | 0120-giac-3.js |
| roundHowText | 8349 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8355 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8361 | 1 | — | 0120-giac-3.js |
| sureZeros | 8366 | 5 | — | 0120-giac-3.js |
| farFrom | 8372 | 8 | — | 0120-giac-3.js |
| halfUlp | 8381 | 1 | — | 0120-giac-3.js |
| keptValue | 8389 | 11 | — | 0120-giac-3.js |
| applyUnc | 8402 | 1 | — | 0120-giac-3.js |
| settlePM | 8407 | 1 | — | 0120-giac-3.js |
| settleUnc | 8412 | 24 | — | 0120-giac-3.js |
| pmRight | 8453 | 1 | — | 0120-giac-3.js |
| lossKind | 8454 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8469 | 1 | — | 0120-giac-3.js |
| lossFound | 8473 | 18 | — | 0120-giac-3.js |
| settleLoss | 8493 | 35 | — | 0120-giac-3.js |
| lossPreview | 8530 | 6 | — | 0120-giac-3.js |
| decParts | 8538 | 1 | — | 0120-giac-3.js |
| sigDigits | 8540 | 1 | — | 0120-giac-3.js |
| roundSig | 8542 | 1 | — | 0120-giac-3.js |
| decAgree | 8544 | 1 | — | 0120-giac-3.js |
| curPrecision | 8546 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8550 | 1 | — | 0120-giac-3.js |
| ansBack | 8566 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8584 | 1 | — | 0120-giac-3.js |
| bigGet | 8590 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8593 | 1 | — | 0120-giac-3.js |
| bigTried | 8594 | 1 | — | 0120-giac-3.js |
| hpGet | 8595 | 1 | — | 0120-giac-3.js |
| selUnc | 8599 | 5 | — | 0120-giac-3.js |
| lineUsable | 8605 | 1 | — | 0120-giac-3.js |
| refApprox | 8607 | 7 | — | 0120-giac-3.js |
| refineRefs | 8618 | 36 | — | 0120-giac-3.js |
| askExact | 8664 | 8 | — | 0120-giac-3.js |
| askValue | 8672 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8688 | 23 | — | 0120-giac-3.js |
| knowSure | 8713 | 26 | — | 0120-giac-3.js |
| sureRefs | 8740 | 6 | — | 0120-giac-3.js |
| lineAgain | 8751 | 1 | — | 0120-giac-3.js |
| ungrouped | 8752 | 1 | — | 0120-giac-3.js |
| bigExact | 8753 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8794 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8806 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8812 | 4 | — | 0120-giac-3.js |
| insertResult | 8817 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8856 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8865 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8867 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8873 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8874 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8882 | 1 | — | 0120-giac-3.js |
| renderHistory | 8890 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8929 | 4 | — | 0120-giac-3.js |
| drawOlder | 8933 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8948 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8952 | 12 | — | 0120-giac-3.js |
| historyItem | 8965 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9028 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9054 | 16 | — | 0120-giac-3.js |
| oneItems | 9077 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9078 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9079 | 11 | — | 0120-giac-3.js |
| oneLines | 9090 | 14 | — | 0120-giac-3.js |
| edgeFade | 9106 | 6 | — | 0120-giac-3.js |
| fadeSel | 9116 | 1 | — | 0120-giac-3.js |
| fadesIn | 9117 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9130 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9142 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9173 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9225 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9226 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9234 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9269 | 1 | — | 0120-giac-3.js |
| historyMenu | 9270 | 93 | — | 0120-giac-3.js |
| functionOfX | 9366 | 8 | — | 0120-giac-3.js |
| outerParens | 9375 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9394 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9453 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9463 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9473 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9486 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9491 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9504 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9506 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9519 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9522 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9543 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9549 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9550 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9557 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9587 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9588 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9592 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9610 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9728 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9776 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9967 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10029 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10064 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10085 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11199 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11213 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11216 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11222 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11223 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11240 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11244 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11245 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11257 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11267 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11329 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11369 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11502 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11544 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11551 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11552 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11564 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11565 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11566 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11567 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11573 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11599 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11613 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11620 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11636 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11705 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11747 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11756 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11765 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11774 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11784 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11800 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11808 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11814 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11830 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11835 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11847 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11848 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11850 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11853 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11859 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11872 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11873 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11875 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11882 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11903 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11914 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11919 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11940 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11950 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11960 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11967 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11975 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11976 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12025 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12029 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12039 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12088 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12106 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12107 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12108 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12109 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12112 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12117 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12124 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12127 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12140 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12142 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12153 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12161 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12189 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12191 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12205 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12221 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12255 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12269 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12276 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12277 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12289 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12294 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12456 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12466 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12484 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12493 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12514 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12520 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12541 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12547 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12557 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12572 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12604 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12609 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12648 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12678 | 4 | — | 0150-a-line-of-the.js |
| layers | 12682 | 17 | — | 0150-a-line-of-the.js |
| panel | 12701 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12746 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12821 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12829 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12846 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12897 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12927 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12954 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12959 | 14 | — | 0160-examples.js |
| runStarter | 12973 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12983 | 1 | — | 0160-examples.js |
| useExample | 13125 | 4 | — | 0160-examples.js |
| openExamples | 13129 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13165 | 8 | — | 0170-catalogs.js |
| readCatalog | 13180 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13246 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13254 | 7 | — | 0170-catalogs.js |
| catName | 13302 | 1 | — | 0170-catalogs.js |
| openCatalog | 13472 | 68 | — | 0170-catalogs.js |
| localName | 13545 | 8 | — | 0170-catalogs.js |
| catalogRow | 13553 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13593 | 6 | — | 0170-catalogs.js |
| argSep | 13601 | 1 | — | 0170-catalogs.js |
| syntaxText | 13602 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13613 | 4 | — | 0170-catalogs.js |
| useItem | 13617 | 5 | — | 0170-catalogs.js |
| unitText | 13660 | 5 | — | 0170-catalogs.js |
| loadSugData | 13665 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13672 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13700 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13716 | 15 | — | 0170-catalogs.js |
| unitsIn | 13733 | 14 | — | 0170-catalogs.js |
| unitNote | 13747 | 1 | — | 0170-catalogs.js |
| conversionChips | 13785 | 13 | — | 0170-catalogs.js |
| nameChips | 13800 | 40 | — | 0170-catalogs.js |
| unitCategory | 13841 | 4 | — | 0170-catalogs.js |
| showSuggest | 13845 | 11 | — | 0170-catalogs.js |
| applySuggest | 13857 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13884 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13926 | 62 | — | 0170-catalogs.js |
| argContext | 13994 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14012 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14049 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14081 | 1 | — | 0180-plot.js |
| topParts | 14083 | 12 | — | 0180-plot.js |
| topEquals | 14096 | 9 | — | 0180-plot.js |
| polarText | 14106 | 1 | — | 0180-plot.js |
| lineItems | 14108 | 28 | — | 0180-plot.js |
| equal2dKey | 14140 | 1 | — | 0180-plot.js |
| equal2dFor | 14141 | 9 | — | 0180-plot.js |
| plotItems | 14150 | 7 | — | 0180-plot.js |
| itemDefines | 14160 | 1 | — | 0180-plot.js |
| boxKind | 14175 | 1 | — | 0180-plot.js |
| tRange | 14177 | 1 | — | 0180-plot.js |
| sampleCurve | 14179 | 28 | — | 0180-plot.js |
| marchCells | 14209 | 48 | — | 0180-plot.js |
| gridAxis | 14257 | 1 | — | 0180-plot.js |
| computeImplicit | 14259 | 50 | — | 0180-plot.js |
| implicitWindow | 14310 | 8 | — | 0180-plot.js |
| shownExpr | 14321 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14333 | 1 | — | 0190-sliders.js |
| fkLetters | 14336 | 4 | — | 0190-sliders.js |
| sliderLetters | 14340 | 10 | — | 0190-sliders.js |
| withSliders | 14351 | 4 | — | 0190-sliders.js |
| sliderOf | 14358 | 9 | — | 0190-sliders.js |
| sliderSet | 14367 | 5 | — | 0190-sliders.js |
| sliderValues | 14372 | 5 | — | 0190-sliders.js |
| sliderShown | 14377 | 1 | — | 0190-sliders.js |
| sliderBox | 14380 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14508 | 22 | — | 0190-sliders.js |
| sliderGif | 14532 | 39 | — | 0190-sliders.js |
| frameWithBand | 14572 | 12 | — | 0190-sliders.js |
| closedCurve | 14586 | 6 | — | 0190-sliders.js |
| selfCrossings | 14598 | 35 | — | 0190-sliders.js |
| crossesItself | 14633 | 40 | — | 0190-sliders.js |
| polarCover | 14682 | 42 | — | 0190-sliders.js |
| overlapShare | 14724 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14764 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14795 | 1 | — | 0190-sliders.js |
| curveValue | 14796 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14817 | 23 | — | 0190-sliders.js |
| computeCurves | 14840 | 12 | — | 0190-sliders.js |
| curvesBox | 14853 | 8 | — | 0190-sliders.js |
| drawCurves | 14861 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14881 | 10 | — | 0190-sliders.js |
| openPlot | 14891 | 213 | — | 0190-sliders.js |
| openPlotWith | 15112 | 30 | — | 0190-sliders.js |
| askEngine | 15147 | 4 | — | 0190-sliders.js |
| askNumber | 15156 | 4 | — | 0190-sliders.js |
| askText | 15162 | 1 | — | 0190-sliders.js |
| withoutC | 15166 | 8 | — | 0190-sliders.js |
| applyPending | 15175 | 45 | — | 0190-sliders.js |
| compute | 15220 | 98 | — | 0190-sliders.js |
| autoView | 15318 | 50 | — | 0190-sliders.js |
| ctlRoom | 15369 | 4 | — | 0190-sliders.js |
| withoutRoom | 15374 | 5 | — | 0190-sliders.js |
| gifRoom | 15380 | 5 | — | 0190-sliders.js |
| niceStep | 15385 | 6 | — | 0190-sliders.js |
| fmt | 15392 | 7 | — | 0190-sliders.js |
| gridValues | 15401 | 8 | — | 0190-sliders.js |
| viewOk | 15410 | 4 | — | 0190-sliders.js |
| draw | 15414 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15525 | 27 | — | 0190-sliders.js |
| shortValue | 15554 | 10 | — | 0190-sliders.js |
| zoom | 15564 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15595 | 134 | — | 0190-sliders.js |
| showPoint | 15729 | 22 | — | 0190-sliders.js |
| setItems | 15752 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15784 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15832 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15833 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15838 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15854 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15858 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15859 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15874 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15903 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15917 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15942 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16004 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16009 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16010 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16012 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16016 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16028 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16042 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16048 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16057 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16083 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16101 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16125 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16137 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16146 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16149 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16151 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16159 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16179 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16202 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16210 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16212 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16226 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16252 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16254 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16260 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16282 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16284 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16304 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16327 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16333 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16340 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16362 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16393 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16399 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16409 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16441 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16461 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16463 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16473 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16491 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16499 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16506 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16523 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16535 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16548 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16550 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16555 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16561 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16562 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16564 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16565 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16572 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16582 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16590 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16642 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16663 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16668 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16676 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16691 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16723 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16792 | 65 | — | 0230-area.js |
| syncAreaBox | 16858 | 8 | — | 0230-area.js |
| setAreaOpen | 16868 | 11 | — | 0230-area.js |
| revToggled | 16881 | 11 | — | 0230-area.js |
| revFailed | 16900 | 6 | — | 0230-area.js |
| revLit | 16906 | 1 | — | 0230-area.js |
| revTo3d | 16907 | 25 | — | 0230-area.js |
| revHint | 16934 | 13 | — | 0230-area.js |
| revReady | 16949 | 7 | — | 0230-area.js |
| buildShapes | 16960 | 27 | — | 0230-area.js |
| buildShapes2d | 16987 | 1 | — | 0230-area.js |
| drawShape2d | 16990 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17002 | 23 | — | 0230-area.js |
| areaG | 17025 | 1 | — | 0230-area.js |
| areaTyped | 17029 | 1 | — | 0230-area.js |
| areaPairChanged | 17030 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17102 | 16 | — | 0230-area.js |
| findCrossings | 17122 | 44 | — | 0230-area.js |
| crossingsOver | 17169 | 12 | — | 0230-area.js |
| short | 17182 | 1 | — | 0230-area.js |
| splitRoots | 17184 | 8 | — | 0230-area.js |
| computeArea | 17195 | 12 | — | 0230-area.js |
| areaNotDrawn | 17208 | 10 | — | 0230-area.js |
| areaKey | 17219 | 4 | — | 0230-area.js |
| showAreaMode | 17223 | 7 | — | 0230-area.js |
| setAreaMode | 17230 | 11 | — | 0230-area.js |
| revealArea | 17242 | 9 | — | 0230-area.js |
| computeAreaOnly | 17252 | 95 | — | 0230-area.js |
| seriesY | 17349 | 11 | — | 0230-area.js |
| drawArea | 17360 | 88 | — | 0230-area.js |
| fmtK | 17449 | 5 | — | 0230-area.js |
| revState | 17455 | 4 | — | 0230-area.js |
| revUndoable | 17459 | 12 | — | 0230-area.js |
| revRestore | 17471 | 7 | — | 0230-area.js |
| revOpen | 17479 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17498 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17499 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17501 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17506 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17518 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17521 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17534 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17549 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17598 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17605 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17612 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17623 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17646 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17667 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17681 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17691 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17695 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17750 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17752 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17898 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17925 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18016 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18162 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18194 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18207 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18223 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18224 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18226 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18238 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18251 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18258 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18262 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18273 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18479 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18496 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18662 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18680 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18683 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18707 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18727 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18734 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18759 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18772 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18838 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18951 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18986 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18999 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19029 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19051 | 1 | — | 0260-volume.js |
| shapeTo3d | 19053 | 7 | — | 0260-volume.js |
| buildVolume3d | 19060 | 146 | — | 0260-volume.js |
| volumeAuto | 19208 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19220 | 7 | — | 0260-volume.js |
| drawSphere | 19229 | 26 | — | 0260-volume.js |
| clearVolume | 19256 | 8 | — | 0260-volume.js |
| setVolumeShade | 19266 | 15 | — | 0260-volume.js |
| solidNow | 19289 | 7 | — | 0260-volume.js |
| showSolidValues | 19296 | 17 | — | 0260-volume.js |
| solidRefresh | 19314 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19319 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19326 | 30 | — | 0260-volume.js |
| volumeSetup | 19357 | 10 | — | 0260-volume.js |
| realRegion | 19377 | 10 | — | 0260-volume.js |
| findRealRegion | 19387 | 58 | — | 0260-volume.js |
| signChanges | 19446 | 9 | — | 0260-volume.js |
| polar | 19455 | 1 | — | 0260-volume.js |
| regionExpr | 19458 | 6 | — | 0260-volume.js |
| regionNumeric | 19466 | 10 | — | 0260-volume.js |
| regionDigits | 19477 | 1 | — | 0260-volume.js |
| regionExact | 19483 | 1 | — | 0260-volume.js |
| regionIntegral | 19486 | 8 | — | 0260-volume.js |
| aboutValue | 19495 | 1 | — | 0260-volume.js |
| computeVolume | 19498 | 32 | — | 0260-volume.js |
| encOffer | 19533 | 9 | — | 0260-volume.js |
| computeSurface | 19544 | 71 | — | 0260-volume.js |
| encD | 19638 | 1 | — | 0260-volume.js |
| encGrid | 19640 | 5 | — | 0260-volume.js |
| encParts | 19646 | 22 | — | 0260-volume.js |
| encEdge | 19670 | 14 | — | 0260-volume.js |
| nearSimples | 19685 | 12 | — | 0260-volume.js |
| nearSimple | 19697 | 1 | — | 0260-volume.js |
| shiftSq | 19699 | 1 | — | 0260-volume.js |
| encValues | 19701 | 1 | — | 0260-volume.js |
| encRound | 19703 | 39 | — | 0260-volume.js |
| encRect | 19744 | 33 | — | 0260-volume.js |
| encSum | 19779 | 28 | — | 0260-volume.js |
| encNumeric | 19809 | 6 | — | 0260-volume.js |
| encText | 19816 | 12 | — | 0260-volume.js |
| encExpr | 19830 | 13 | — | 0260-volume.js |
| encIntegral | 19845 | 20 | — | 0260-volume.js |
| encRegion | 19868 | 34 | — | 0260-volume.js |
| computeEnclosed | 19903 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19993 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19994 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20007 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20019 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20040 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20042 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20142 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20215 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20232 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20232 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20234 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20242 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20257 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20265 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20271 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20306 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20316 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20328 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20412 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20418 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20427 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20506 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20508 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20517 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20542 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20573 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20639 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20659 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20672 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20683 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20684 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20690 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20748 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20749 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20749 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20750 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20751 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20752 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20753 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20790 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20804 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20805 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20811 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20835 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20844 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20879 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20886 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20889 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20896 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20914 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20921 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20949 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20955 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20956 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21146 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21159 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21209 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21217 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21233 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21267 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21285 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21286 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21293 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21299 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21311 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21316 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21331 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21350 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21371 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21421 | 10 | — | 0290-3d-plot-1.js |
| labText | 21432 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21435 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21436 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21447 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21462 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21467 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21486 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21501 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21530 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21532 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21534 | 1 | — | 0290-3d-plot-1.js |
| digits | 21536 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21546 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21550 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21557 | 29 | — | 0290-3d-plot-1.js |
| digText | 21587 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21596 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21598 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21600 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21604 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21616 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21696 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21705 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21721 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21728 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21901 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21928 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21957 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21978 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21990 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22003 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22016 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22074 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22077 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22106 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22184 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22215 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22256 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22301 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22308 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22314 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22323 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22328 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22334 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22335 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22336 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22340 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22341 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22342 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22350 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22402 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22426 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22483 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22513 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22546 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22570 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22577 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22636 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22643 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22854 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22873 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22916 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22919 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22920 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22922 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22926 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22932 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23047 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23096 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23116 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23251 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23264 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23321 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23442 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23607 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23650 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23851 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23872 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23874 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23885 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23904 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23935 | 1 | — | 0310-3d-plot-3.js |
| pp | 23937 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23940 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23947 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23957 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23964 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24002 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24042 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24050 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24057 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24087 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24089 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24096 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24113 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24127 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24202 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24317 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24387 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24416 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24469 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24494 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24553 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24565 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24817 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24821 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25608 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25621 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25642 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25673 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25893 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25894 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25896 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25905 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25906 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25908 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25911 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25912 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25918 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25929 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25930 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25943 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25976 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25990 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26010 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26033 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26057 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26077 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26094 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26099 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26105 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26119 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26120 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26137 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26163 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26177 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26201 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26214 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26241 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26785 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26791 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26795 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26796 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26797 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26803 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26822 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26880 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26884 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26890 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26898 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26911 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27116 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27173 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27176 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27179 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27180 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27181 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27207 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27214 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27226 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27235 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27255 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27278 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27284 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27288 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27307 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27345 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27389 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27423 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27425 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27426 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27432 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27434 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27446 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27459 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27471 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27482 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27501 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27514 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27536 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27543 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27555 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27560 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27605 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27633 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27648 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27696 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27944 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27969 | 14 | — | 0380-user-definitions.js |
| noteNames | 27984 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28003 | 8 | — | 0380-user-definitions.js |
| noArgument | 28012 | 1 | — | 0380-user-definitions.js |
| savedForm | 28014 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28019 | 30 | — | 0380-user-definitions.js |
| renameDef | 28053 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28064 | 5 | — | 0380-user-definitions.js |
| defsNow | 28102 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28108 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28124 | 1 | — | 0380-user-definitions.js |
| openDefs | 28125 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28280 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28288 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28307 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28335 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28345 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28346 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28355 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28366 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28376 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28420 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28441 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28453 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28466 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28479 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28480 | 28 | — | 0400-history-search-selection.js |
| selKey | 28513 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28514 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28538 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28563 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28571 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28600 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28607 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28621 | 15 | — | 0400-history-search-selection.js |
| selMore | 28636 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28709 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28714 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28726 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28727 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28743 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28752 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28782 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28796 | 7 | — | 0410-memory-keys.js |
| showMemory | 28803 | 11 | — | 0410-memory-keys.js |
| memOp | 28820 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28839 | 1 | — | 0410-memory-keys.js |
| memRecall | 28848 | 3 | — | 0410-memory-keys.js |
| memAdd | 28853 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 28924 | 10 | — | 0420-what-is-new.js |
| NEWS_231 | 28934 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28948 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28965 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28970 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28987 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28997 | 5 | — | 0420-what-is-new.js |
| CARDS | 29004 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29013 | 5 | — | 0420-what-is-new.js |
| closeNews | 29020 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29021 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29065 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29088 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29089 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29092 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29103 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29105 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29133 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29139 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29147 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29152 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29161 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29211 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29213 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29229 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29239 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29249 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29257 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29259 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29280 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29302 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29320 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29329 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29346 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29349 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29355 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29364 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29374 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29385 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29410 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29414 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29421 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29442 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29443 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29457 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29463 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29469 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29484 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29588 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29595 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29623 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29629 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29638 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29645 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29652 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29658 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29663 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29668 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29669 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29670 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29679 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29684 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29695 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29702 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29726 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29729 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29746 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29777 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29787 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29792 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29795 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29798 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29802 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29813 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29832 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30054 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30071 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30073 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30081 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30085 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30092 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30101 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30108 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30115 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30138 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30139 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30143 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30155 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30169 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30231 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30264 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30351 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30364 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30401 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30403 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30405 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30408 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30415 | 1 | — | 0440-everyday-calculations.js |
| grown | 30418 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30420 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30499 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30501 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30540 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30547 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30549 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30550 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30552 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30552 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30554 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30556 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30559 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30563 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30563 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30565 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30566 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30567 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30569 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30571 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30584 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30588 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30589 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30593 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30652 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30662 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30672 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30770 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30844 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30893 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30970 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31014 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31024 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31084 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31091 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31093 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31113 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31114 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31115 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31117 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31120 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31121 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31167 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31182 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31186 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31192 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31198 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31245 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31261 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31263 | 5 | — | 0460-statistics-1.js |
| statNum | 31269 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31284 | 5 | — | 0460-statistics-1.js |
| statVal | 31293 | 4 | — | 0460-statistics-1.js |
| statPlain | 31305 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31316 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31328 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31340 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31353 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31360 | 4 | — | 0460-statistics-1.js |
| statMedian | 31370 | 1 | — | 0460-statistics-1.js |
| statSum | 31374 | 5 | — | 0460-statistics-1.js |
| statOne | 31380 | 17 | — | 0460-statistics-1.js |
| allSame | 31400 | 1 | — | 0460-statistics-1.js |
| statLine | 31403 | 17 | — | 0460-statistics-1.js |
| statR2 | 31422 | 10 | — | 0460-statistics-1.js |
| statModels | 31433 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31550 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31564 | 1 | — | 0460-statistics-1.js |
| notePut | 31565 | 1 | — | 0460-statistics-1.js |
| noteSum | 31566 | 1 | — | 0460-statistics-1.js |
| cellPut | 31569 | 1 | — | 0460-statistics-1.js |
| cellSum | 31570 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31571 | 21 | — | 0460-statistics-1.js |
| slipKey | 31620 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31622 | 155 | — | 0460-statistics-1.js |
| importDecode | 31794 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31812 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31833 | 7 | — | 0460-statistics-1.js |
| importParse | 31841 | 33 | — | 0460-statistics-1.js |
| importFailText | 31874 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31888 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31903 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31979 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32003 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32009 | 2 | — | 0460-statistics-1.js |
| noteWord | 32013 | 1 | — | 0460-statistics-1.js |
| noteUses | 32015 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32029 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32719 | 9 | — | 0470-statistics-2.js |
| DISTS | 32729 | 7 | — | 0470-statistics-2.js |
| distCheck | 32738 | 7 | — | 0470-statistics-2.js |
| distPdf | 32746 | 14 | — | 0470-statistics-2.js |
| distMoments | 32781 | 7 | — | 0470-statistics-2.js |
| distRange | 32788 | 8 | — | 0470-statistics-2.js |
| distExpr | 32802 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32817 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32837 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32880 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32908 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32924 | 8 | — | 0470-statistics-2.js |
| tickNum | 32932 | 1 | — | 0470-statistics-2.js |
| binStep | 32936 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32947 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32949 | 1 | — | 0470-statistics-2.js |
| statsNow | 32955 | 1 | — | 0470-statistics-2.js |
| statsWith | 32962 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32974 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32997 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33011 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33765 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33771 | 5 | — | 0470-statistics-2.js |
| unitKind | 33789 | 1 | — | 0470-statistics-2.js |
| convUnits | 33792 | 1 | — | 0470-statistics-2.js |
| unitShort | 33794 | 1 | — | 0470-statistics-2.js |
| unitName | 33796 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33798 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33799 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33801 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33803 | 4 | — | 0470-statistics-2.js |
| plainText | 33813 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33815 | 6 | — | 0470-statistics-2.js |
| currencySign | 33822 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33829 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33835 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33837 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33840 | 1 | — | 0470-statistics-2.js |
| unitParts | 33842 | 13 | — | 0470-statistics-2.js |
| unitWords | 33856 | 1 | — | 0470-statistics-2.js |
| unitFind | 33858 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33880 | 33 | — | 0470-statistics-2.js |
| openConverter | 33915 | 5 | — | 0470-statistics-2.js |
| convertPane | 33927 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33934 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34398 | 1 | — | 0480-tools-1.js |
| toolMatches | 34399 | 6 | — | 0480-tools-1.js |
| toolTexts | 34410 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34423 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34432 | 4 | — | 0480-tools-1.js |
| toolMoment | 34441 | 1 | — | 0480-tools-1.js |
| toolCopy | 34442 | 1 | — | 0480-tools-1.js |
| toolKeep | 34443 | 1 | — | 0480-tools-1.js |
| toolMemo | 34445 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34446 | 1 | — | 0480-tools-1.js |
| itApi | 34447 | 8 | — | 0480-tools-1.js |
| loadCAD | 34456 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34462 | 4 | — | 0480-tools-1.js |
| cadApi | 34466 | 12 | — | 0480-tools-1.js |
| openCAD | 34478 | 4 | — | 0480-tools-1.js |
| pickCad | 34484 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34509 | 8 | — | 0480-tools-1.js |
| cadArrived | 34517 | 26 | — | 0480-tools-1.js |
| loadAR | 34544 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34547 | 4 | — | 0480-tools-1.js |
| arApi | 34553 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34560 | 3 | — | 0480-tools-1.js |
| loadTech | 34566 | 4 | — | 0480-tools-1.js |
| jsonOf | 34570 | 1 | — | 0480-tools-1.js |
| techApi | 34571 | 23 | — | 0480-tools-1.js |
| openTech | 34594 | 3 | — | 0480-tools-1.js |
| openToolLine | 34598 | 1 | — | 0480-tools-1.js |
| itKindOf | 34603 | 17 | — | 0480-tools-1.js |
| itWork | 34620 | 4 | — | 0480-tools-1.js |
| itPreview | 34625 | 8 | — | 0480-tools-1.js |
| itCommit | 34634 | 13 | — | 0480-tools-1.js |
| updateItBand | 34650 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34666 | 3 | — | 0480-tools-1.js |
| useTool | 34669 | 11 | — | 0480-tools-1.js |
| toolRow | 34680 | 5 | — | 0480-tools-1.js |
| openTools | 34685 | 58 | — | 0480-tools-1.js |
| PH_CATS | 34752 | 2 | — | 0480-tools-1.js |
| PV | 34755 | 23 | — | 0480-tools-1.js |
| PHYS | 34780 | 146 | — | 0480-tools-1.js |
| typedSig | 34928 | 8 | — | 0480-tools-1.js |
| sigRound | 34940 | 17 | — | 0480-tools-1.js |
| unitShow | 34958 | 1 | — | 0480-tools-1.js |
| supNum | 34959 | 1 | — | 0480-tools-1.js |
| unitDim | 34962 | 8 | — | 0480-tools-1.js |
| closedExpr | 34973 | 1 | — | 0480-tools-1.js |
| physValue | 34974 | 16 | — | 0480-tools-1.js |
| physParse | 34991 | 6 | — | 0480-tools-1.js |
| physAsk | 35010 | 1 | — | 0480-tools-1.js |
| physGate | 35012 | 21 | — | 0480-tools-1.js |
| physSolve | 35033 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35085 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35282 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35283 | 1 | — | 0480-tools-1.js |
| prRng | 35286 | 5 | — | 0480-tools-1.js |
| prGcd | 35291 | 1 | — | 0480-tools-1.js |
| prQ | 35292 | 1 | — | 0480-tools-1.js |
| prQtext | 35293 | 1 | — | 0480-tools-1.js |
| prPoly | 35296 | 9 | — | 0480-tools-1.js |
| prMake | 35306 | 75 | — | 0480-tools-1.js |
| prSteps | 35382 | 1 | — | 0480-tools-1.js |
| prAsk | 35383 | 6 | — | 0480-tools-1.js |
| prAnswer | 35390 | 8 | — | 0480-tools-1.js |
| prParts | 35399 | 7 | — | 0480-tools-1.js |
| prJudge | 35407 | 23 | — | 0480-tools-1.js |
| prHint | 35431 | 11 | — | 0480-tools-1.js |
| prRedo | 35442 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35443 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35444 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35448 | 2 | — | 0480-tools-1.js |
| prIsIT | 35450 | 1 | — | 0480-tools-1.js |
| prSub | 35451 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35452 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35453 | 76 | — | 0480-tools-1.js |
| prAskIT | 35529 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35555 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35567 | 18 | — | 0480-tools-1.js |
| prHintIT | 35586 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35614 | 32 | — | 0480-tools-1.js |
| itGoName | 35762 | 6 | — | 0490-tools-2.js |
| itGo | 35768 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35773 | 23 | — | 0490-tools-2.js |
| openITIndex | 35796 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35810 | 13 | — | 0490-tools-2.js |
| prPrint | 35823 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35833 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35943 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36027 | 1 | — | 0490-tools-2.js |
| cardOf | 36036 | 1 | — | 0490-tools-2.js |
| levelName | 36037 | 1 | — | 0490-tools-2.js |
| openLearn | 36038 | 30 | — | 0490-tools-2.js |
| cardGraph | 36069 | 37 | — | 0490-tools-2.js |
| cardExample | 36110 | 18 | — | 0490-tools-2.js |
| cardSection | 36128 | 1 | — | 0490-tools-2.js |
| symLearned | 36145 | 1 | — | 0490-tools-2.js |
| symDictInto | 36146 | 25 | — | 0490-tools-2.js |
| symExample | 36175 | 7 | — | 0490-tools-2.js |
| symSlider | 36183 | 28 | — | 0490-tools-2.js |
| openSymCard | 36212 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36239 | 33 | — | 0490-tools-2.js |
| openCard | 36273 | 34 | — | 0490-tools-2.js |
| autoArgs | 36308 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36309 | 27 | — | 0490-tools-2.js |
| keyWhere | 36340 | 8 | — | 0490-tools-2.js |
| howShown | 36348 | 1 | — | 0490-tools-2.js |
| howGo | 36349 | 1 | — | 0490-tools-2.js |
| howRow | 36350 | 9 | — | 0490-tools-2.js |
| cardForLine | 36360 | 24 | — | 0490-tools-2.js |
| cardKeys | 36385 | 1 | — | 0490-tools-2.js |
| cardHow | 36390 | 7 | — | 0490-tools-2.js |
| lsE | 36398 | 1 | — | 0490-tools-2.js |
| lsS | 36399 | 1 | — | 0490-tools-2.js |
| ownText | 36401 | 1 | — | 0490-tools-2.js |
| lessonFill | 36412 | 10 | — | 0490-tools-2.js |
| prHow | 36424 | 1 | — | 0490-tools-2.js |
| unitSheet | 36427 | 10 | — | 0490-tools-2.js |
| newestLine | 36440 | 1 | — | 0490-tools-2.js |
| openToolId | 36441 | 1 | — | 0490-tools-2.js |
| open3dTry | 36442 | 7 | — | 0490-tools-2.js |
| needLine | 36449 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36450 | 36 | — | 0490-tools-2.js |
| openAppCard | 36486 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36505 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36510 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36518 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36530 | 8 | — | 0500-lists.js |
| openLists | 36538 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36562 | 2 | — | 0510-result-actions.js |
| copyActs | 36564 | 1 | — | 0510-result-actions.js |
| valueSheet | 36565 | 6 | — | 0510-result-actions.js |
| resultSheet | 36579 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36592 | 7 | — | 0510-result-actions.js |
| keepResult | 36607 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36617 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36793 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37001 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37043 | 1 | — | 0520-settings.js |
| updateChips | 37044 | 12 | — | 0520-settings.js |
| fitBar | 37064 | 6 | — | 0520-settings.js |
| fitEntry | 37089 | 28 | — | 0520-settings.js |
| fieldInSight | 37119 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37129 | 10 | — | 0520-settings.js |
| precisionOther | 37140 | 6 | — | 0520-settings.js |
| cycle | 37146 | 7 | — | 0520-settings.js |
| quickNow | 37157 | 1 | — | 0520-settings.js |
| quickSheet | 37158 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37180 | 6 | — | 0520-settings.js |
| saveSettings | 37191 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37209 | 5 | — | 0530-about.js |
| shareApp | 37215 | 6 | — | 0530-about.js |
| sendFeedback | 37223 | 9 | — | 0530-about.js |
| openAbout | 37232 | 53 | — | 0530-about.js |
| loadLicenses | 37286 | 10 | — | 0530-about.js |
| openLicenses | 37296 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37325 | 1 | — | 0540-pro.js |
| proPrompt | 37331 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37368 | 5 | — | 0540-pro.js |
| openTerms | 37376 | 1 | — | 0540-pro.js |
| cautionLine | 37382 | 4 | — | 0540-pro.js |
| joinSentences | 37387 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37392 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37404 | 1 | — | 0540-pro.js |
| PRO_LINE | 37406 | 24 | — | 0540-pro.js |
| PRO_INFO | 37431 | 32 | — | 0540-pro.js |
| proFeatures | 37467 | 7 | — | 0540-pro.js |
| proIco | 37497 | 6 | — | 0540-pro.js |
| freeFeatures | 37504 | 6 | — | 0540-pro.js |
| openPro | 37510 | 7 | — | 0540-pro.js |
| proStrip | 37521 | 18 | — | 0540-pro.js |
| fillPro | 37539 | 78 | — | 0540-pro.js |
| buyPro | 37617 | 4 | — | 0540-pro.js |
| restorePro | 37621 | 5 | — | 0540-pro.js |
| proChanged | 37627 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37643 | 30 | — | 0550-export.js |
| plainNumber | 37678 | 4 | — | 0550-export.js |
| clearHistImport | 37690 | 4 | histImport | 0550-export.js |
| importHistory | 37694 | 6 | histImport | 0550-export.js |
| csvContext | 37715 | 6 | — | 0550-export.js |
| readContext | 37721 | 13 | — | 0550-export.js |
| mapSnapshot | 37734 | 1 | — | 0550-export.js |
| fitFormOk | 37739 | 1 | — | 0550-export.js |
| histArith | 37740 | 1 | — | 0550-export.js |
| histValueOk | 37741 | 1 | — | 0550-export.js |
| saysExact | 37744 | 1 | — | 0550-export.js |
| keptValueOk | 37745 | 1 | — | 0550-export.js |
| histDec | 37753 | 1 | — | 0550-export.js |
| histKindCell | 37761 | 1 | — | 0550-export.js |
| histValueCell | 37769 | 1 | — | 0550-export.js |
| histSolFits | 37772 | 9 | — | 0550-export.js |
| histValueFits | 37784 | 21 | — | 0550-export.js |
| histToolFromFile | 37809 | 15 | — | 0550-export.js |
| exprForm | 37828 | 1 | — | 0550-export.js |
| histKeyExpr | 37829 | 1 | — | 0550-export.js |
| histFromComma | 37831 | 7 | — | 0550-export.js |
| histFromFile | 37842 | 6 | — | 0550-export.js |
| histExprFromFile | 37851 | 4 | — | 0550-export.js |
| histMinute | 37857 | 1 | — | 0550-export.js |
| histFileSame | 37870 | 23 | — | 0550-export.js |
| histAnswerKey | 37896 | 6 | — | 0550-export.js |
| histSameLine | 37905 | 2 | — | 0550-export.js |
| renumberRead | 37911 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37926 | 6 | — | 0550-export.js |
| parseHistoryFile | 37933 | 98 | — | 0550-export.js |
| histCsvKey | 38056 | 1 | — | 0550-export.js |
| readHistoryFile | 38065 | 85 | histPinned | 0550-export.js |
| historyFileText | 38154 | 1 | — | 0550-export.js |
| exportHistory | 38157 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38181 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38186 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38194 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38204 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38210 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38219 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38237 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38267 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38290 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38302 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38313 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38351 | 7 | — | 0570-back-pause.js |
| resetKeys | 38362 | 5 | — | 0570-back-pause.js |
| resetSheet | 38367 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38392 | 12 | — | 0570-back-pause.js |
| undoReady | 38406 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38410 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38412 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38415 | 7 | — | 0570-back-pause.js |
| resetAll | 38422 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38452 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38461 | 23 | — | 0570-back-pause.js |
| defsOf | 38484 | 1 | — | 0570-back-pause.js |
| namesGone | 38486 | 10 | — | 0570-back-pause.js |
| putBackLater | 38499 | 7 | — | 0570-back-pause.js |
| lostSheet | 38508 | 10 | — | 0570-back-pause.js |
| resetUndo | 38518 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38579 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38588 | 4 | — | 0570-back-pause.js |
| plainObj | 38592 | 1 | — | 0570-back-pause.js |
| keptInner | 38594 | 1 | — | 0570-back-pause.js |
| nameOk | 38596 | 1 | — | 0570-back-pause.js |
| textOk | 38597 | 1 | — | 0570-back-pause.js |
| defVarOk | 38598 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38599 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38602 | 2 | — | 0570-back-pause.js |
| backupValue | 38605 | 57 | — | 0570-back-pause.js |
| backupCheck | 38665 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38714 | 4 | — | 0570-back-pause.js |
| utf8Size | 38739 | 10 | — | 0570-back-pause.js |
| megabytes | 38749 | 1 | — | 0570-back-pause.js |
| groupedInt | 38750 | 1 | — | 0570-back-pause.js |
| backupOver | 38752 | 35 | — | 0570-back-pause.js |
| backupData | 38788 | 24 | — | 0570-back-pause.js |
| backupExport | 38812 | 31 | — | 0570-back-pause.js |
| backupSaved | 38844 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38858 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38876 | 13 | — | 0570-back-pause.js |
| backupArrived | 38890 | 7 | — | 0570-back-pause.js |
| backupSheet | 38898 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38928 | 1 | — | 0570-back-pause.js |
| defineEach | 38930 | 13 | — | 0570-back-pause.js |
| backupApply | 38943 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38994 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38995 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39028 | 3 | — | 0580-boot.js |
| activeSkin | 39031 | 1 | — | 0580-boot.js |
| skinFace | 39033 | 6 | — | 0580-boot.js |
| openSettingAt | 39040 | 8 | — | 0580-boot.js |
| openThemes | 39049 | 5 | — | 0580-boot.js |
| closeSkinTip | 39059 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39060 | 21 | skinTip | 0580-boot.js |
| tellBars | 39084 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39094 | 7 | — | 0580-boot.js |
| addKeyHint | 39102 | 4 | — | 0580-boot.js |
| syncKeyHints | 39106 | 6 | — | 0580-boot.js |
| fitKeyHints | 39114 | 13 | — | 0580-boot.js |
| applyTheme | 39128 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39159 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39184 | 19 | — | 0580-boot.js |
| chooseLanguage | 39206 | 5 | — | 0580-boot.js |
| langAutoLabel | 39212 | 5 | — | 0580-boot.js |
| langAutoNote | 39217 | 1 | — | 0580-boot.js |
| setLanguage | 39218 | 25 | — | 0580-boot.js |
| laterScript | 39271 | 21 | — | 0580-boot.js |
| holdTaps | 39293 | 8 | — | 0580-boot.js |
| boot | 39301 | 33 | — | 0580-boot.js |
| startupMark | 39339 | 8 | — | 0580-boot.js |
| startEngine | 39354 | 44 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39398 | 7 | — | 0580-boot.js |
