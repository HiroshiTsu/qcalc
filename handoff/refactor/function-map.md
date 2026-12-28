# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,403、ページの関数の一番上の関数 1,806、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24806 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32985 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32003 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26226 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5785 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33908 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24550 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27681 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29806 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14876 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36766 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18258 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26896 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23635 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9759 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20941 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35058 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22628 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21713 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18481 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12277 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23427 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31596 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28110 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19045 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34753 | 146 | tools | 0480-tools-1.js |
| revShells | 17737 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18001 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5081 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15580 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12447 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1902 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2897 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1723 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11501 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1909 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2402 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28291 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8874 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2864 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28404 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31875 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1906 | 57 | 2 | keepLine, releaseKept |
| histSel | 1883 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1911 | 8 | 2 | liveCell, liveCellOff |
| page | 2193 | 8 | 2 | setPage, settingsChanged |
| sugData | 13616 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1885 | 5 | 2 | memAdd, memOp |
| backupTip | 38965 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1883 | 4 | 2 | closeNews, showNews |
| fromBand | 1912 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5707 | 4 | 2 | commit, commitWork |
| stopping | 5707 | 4 | 2 | commit, commitWork |
| ansLater | 573 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39030 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 351 | 2 | 2 | hideToast, toast |
| histQuery | 1883 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1911 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1982 | 2 | 2 | autoFold, foldKeys |
| refitT | 877 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 962 | 1 | 2 | openSettings, saveSettings |
| livePending | 1910 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3626 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5707 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12936 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13616 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37659 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38273 | 1 | 2 | fileSaved, saveText |
| S | 927 | 81 | 1 | openSettings |
| NF | 994 | 46 | 1 | applyNumFmt |
| commaMode | 994 | 30 | 1 | applyNumFmt |
| engineReady | 3626 | 11 | 1 | startEngine |
| ansNos | 1741 | 10 | 1 | setAnsNos |
| PRO | 1281 | 6 | 1 | proChanged |
| dualKeys | 2402 | 6 | 1 | applyDualKeys |
| keysFolded | 2446 | 6 | 1 | foldKeys |
| rpnKeys | 2357 | 5 | 1 | buildKeypad |
| histTouching | 1925 | 4 | 1 | histTouchEnd |
| digitsSeen | 29222 | 4 | 1 | digitsMark |
| histReveal | 1915 | 3 | 1 | revealHistLine |
| pinch | 2042 | 3 | 1 | bindPinch |
| engineName | 37171 | 3 | 1 | startEngine |
| ansFromPage | 583 | 2 | 1 | setAnsFromPage |
| liveRes | 1910 | 2 | 1 | showPreview |
| progEl | 2574 | 2 | 1 | progBand |
| rpnEl | 2774 | 2 | 1 | rpnPaint |
| previewTimer | 3626 | 2 | 1 | exprChanged |
| busyTimer | 5707 | 2 | 1 | commitWork |
| flashTimer | 6078 | 2 | 1 | flashRecorded |
| iRad | 15991 | 2 | 1 | computeCurveSolid |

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
| textMax | 855 | 1 | — | 0040-settings.js |
| clampText | 856 | 1 | — | 0040-settings.js |
| textFactor | 857 | 1 | — | 0040-settings.js |
| textScale | 858 | 1 | — | 0040-settings.js |
| histScale | 859 | 1 | — | 0040-settings.js |
| wrapMode | 867 | 1 | — | 0040-settings.js |
| wrapChars | 868 | 1 | — | 0040-settings.js |
| applyWrap | 869 | 5 | — | 0040-settings.js |
| applyTextSize | 879 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 895 | 5 | refitT | 0040-settings.js |
| setTextFactor | 902 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 976 | 4 | — | 0050-number-format.js |
| localeFormat | 983 | 11 | — | 0050-number-format.js |
| groupLike | 1001 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1016 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1056 | 14 | — | 0050-number-format.js |
| isDigit | 1070 | 1 | — | 0050-number-format.js |
| ungroupDots | 1076 | 5 | — | 0050-number-format.js |
| unApart | 1084 | 1 | — | 0050-number-format.js |
| toInternal | 1085 | 12 | — | 0050-number-format.js |
| basedPoint | 1098 | 1 | — | 0050-number-format.js |
| toDisplay | 1103 | 1 | — | 0050-number-format.js |
| answerDisplay | 1105 | 1 | — | 0050-number-format.js |
| withSigns | 1106 | 7 | — | 0050-number-format.js |
| displayed | 1113 | 8 | — | 0050-number-format.js |
| mathSource | 1138 | 13 | — | 0050-number-format.js |
| commaMath | 1152 | 17 | — | 0050-number-format.js |
| decSign | 1170 | 1 | — | 0050-number-format.js |
| digitSpaces | 1182 | 27 | — | 0050-number-format.js |
| groupedRun | 1212 | 11 | — | 0050-number-format.js |
| barsProblem | 1226 | 5 | — | 0050-number-format.js |
| formatProblem | 1232 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1282 | 8 | — | 0060-pro.js |
| proOffered | 1290 | 1 | — | 0060-pro.js |
| hasPro | 1291 | 1 | — | 0060-pro.js |
| proGate | 1362 | 6 | — | 0060-pro.js |
| maxPrecision | 1368 | 1 | — | 0060-pro.js |
| try3dLeft | 1378 | 4 | — | 0060-pro.js |
| can3d | 1382 | 1 | — | 0060-pro.js |
| may3d | 1384 | 1 | — | 0060-pro.js |
| open3dOk | 1386 | 6 | — | 0060-pro.js |
| startTry3d | 1392 | 6 | — | 0060-pro.js |
| endTry3d | 1399 | 7 | — | 0060-pro.js |
| showTry3d | 1406 | 1 | — | 0060-pro.js |
| trycadLeft | 1411 | 1 | — | 0060-pro.js |
| trycadMark | 1415 | 1 | — | 0060-pro.js |
| trycadWasOn | 1416 | 1 | — | 0060-pro.js |
| cadOk | 1417 | 12 | — | 0060-pro.js |
| endTrycad | 1429 | 6 | — | 0060-pro.js |
| left3d | 1437 | 6 | — | 0060-pro.js |
| reviewApi | 1467 | 4 | — | 0060-pro.js |
| reviewRec | 1471 | 1 | — | 0060-pro.js |
| installTime | 1479 | 6 | — | 0060-pro.js |
| reviewWhy | 1486 | 22 | — | 0060-pro.js |
| reviewMoment | 1509 | 6 | — | 0060-pro.js |
| askReview | 1515 | 6 | — | 0060-pro.js |
| reviewNote | 1521 | 1 | — | 0060-pro.js |
| noteUse | 1527 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1532 | 9 | — | 0060-pro.js |
| reviewDone | 1542 | 7 | — | 0060-pro.js |
| decimalsOnly | 1556 | 1 | — | 0060-pro.js |
| withFraction | 1558 | 1 | — | 0060-pro.js |
| optsFor | 1559 | 4 | — | 0060-pro.js |
| addNotes | 1566 | 4 | — | 0060-pro.js |
| exactBeside | 1573 | 4 | — | 0060-pro.js |
| plainerForms | 1577 | 19 | — | 0060-pro.js |
| engineOpts | 1596 | 7 | — | 0060-pro.js |
| timeLimit | 1628 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1646 | 14 | — | 0070-history.js |
| histLineCheck | 1688 | 16 | — | 0070-history.js |
| validAnsNo | 1704 | 1 | — | 0070-history.js |
| histNoOf | 1722 | 1 | — | 0070-history.js |
| numberLines | 1725 | 6 | histNo | 0070-history.js |
| ansSkip | 1740 | 1 | — | 0070-history.js |
| setAnsNos | 1749 | 4 | ansNos | 0070-history.js |
| ansOf | 1755 | 13 | — | 0070-history.js |
| ansFollowHistory | 1770 | 9 | — | 0070-history.js |
| ansOfNow | 1780 | 7 | — | 0070-history.js |
| keepAsAns | 1789 | 15 | — | 0070-history.js |
| ansAgain | 1804 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1827 | 6 | — | 0070-history.js |
| ansNowAt | 1834 | 6 | — | 0070-history.js |
| toAsk | 1855 | 1 | — | 0070-history.js |
| askUses | 1856 | 16 | — | 0070-history.js |
| saveHistoryNow | 1873 | 1 | — | 0070-history.js |
| trimHistory | 1876 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1936 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1942 | 1 | — | 0080-elements-1.js |
| histUser | 1943 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1944 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1970 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1985 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1996 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2018 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2024 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2043 | 1 | — | 0080-elements-1.js |
| pinchApply | 2046 | 9 | — | 0080-elements-1.js |
| freezeLong | 2059 | 9 | — | 0080-elements-1.js |
| thawLong | 2068 | 1 | — | 0080-elements-1.js |
| bindPinch | 2069 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2179 | 1 | — | 0080-elements-1.js |
| makeKey | 2218 | 46 | — | 0080-elements-1.js |
| bindPress | 2267 | 25 | — | 0080-elements-1.js |
| openVarPop | 2295 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2307 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2313 | 1 | — | 0080-elements-1.js |
| symPage | 2317 | 23 | — | 0080-elements-1.js |
| symFields | 2341 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2358 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2404 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2427 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2428 | 12 | — | 0080-elements-1.js |
| foldKeys | 2447 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2463 | 35 | — | 0080-elements-1.js |
| setPage | 2498 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2511 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2524 | 9 | — | 0080-elements-1.js |
| progOn | 2544 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2545 | 4 | — | 0080-elements-1.js |
| progType | 2550 | 7 | — | 0080-elements-1.js |
| progInt | 2558 | 5 | — | 0080-elements-1.js |
| progParts | 2563 | 11 | — | 0080-elements-1.js |
| progBand | 2575 | 10 | progEl | 0080-elements-1.js |
| progSave | 2585 | 1 | — | 0080-elements-1.js |
| rpnClean | 2601 | 10 | — | 0080-elements-1.js |
| rpnItem | 2612 | 8 | — | 0080-elements-1.js |
| rpnLine | 2621 | 1 | — | 0080-elements-1.js |
| rpnFill | 2623 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2630 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2637 | 1 | — | 0080-elements-1.js |
| rpnSave | 2639 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2640 | 1 | — | 0080-elements-1.js |
| rpnKey | 2644 | 7 | — | 0080-elements-1.js |
| rpnArg | 2654 | 14 | — | 0080-elements-1.js |
| rpnWork | 2671 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2681 | 1 | — | 0080-elements-1.js |
| rpnTake | 2682 | 16 | — | 0080-elements-1.js |
| rpnOp | 2698 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2723 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2734 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2745 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2751 | 7 | — | 0080-elements-1.js |
| rpnShown | 2762 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2775 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2804 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2807 | 6 | — | 0080-elements-1.js |
| progRefresh | 2814 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2819 | 37 | — | 0080-elements-1.js |
| offerUndo | 2865 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2870 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2888 | 6 | — | 0080-elements-1.js |
| nfOpts | 2898 | 1 | — | 0080-elements-1.js |
| tgt | 2902 | 1 | — | 0080-elements-1.js |
| boxed | 2902 | 1 | — | 0080-elements-1.js |
| targetChanged | 2905 | 1 | — | 0080-elements-1.js |
| boxSelected | 2907 | 1 | — | 0080-elements-1.js |
| stepOver | 2909 | 1 | — | 0080-elements-1.js |
| insert | 2910 | 34 | — | 0080-elements-1.js |
| naturalKey | 2949 | 17 | — | 0080-elements-1.js |
| naturalMove | 2968 | 11 | — | 0080-elements-1.js |
| mlOn | 2987 | 1 | — | 0080-elements-1.js |
| mlSetup | 2998 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3029 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3031 | 1 | — | 0080-elements-1.js |
| mlFromField | 3035 | 22 | — | 0080-elements-1.js |
| mlPlain | 3057 | 5 | — | 0080-elements-1.js |
| mlChanged | 3064 | 9 | — | 0080-elements-1.js |
| mlText | 3073 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3074 | 2 | — | 0080-elements-1.js |
| mlWords | 3077 | 5 | — | 0080-elements-1.js |
| mlInsert | 3083 | 14 | — | 0080-elements-1.js |
| mlAction | 3098 | 8 | — | 0080-elements-1.js |
| action | 3106 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3196 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3315 | 14 | — | 0080-elements-1.js |
| autosize | 3329 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3351 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3358 | 15 | — | 0080-elements-1.js |
| revealX | 3373 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3396 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3431 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3432 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3468 | 1 | — | 0086-key-modes.js |
| kmParen | 3470 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3476 | 5 | — | 0086-key-modes.js |
| kmBuild | 3481 | 12 | — | 0086-key-modes.js |
| firstModes | 3494 | 5 | — | 0086-key-modes.js |
| kmTitle | 3499 | 1 | — | 0086-key-modes.js |
| kmChoose | 3500 | 5 | — | 0086-key-modes.js |
| kmSet | 3505 | 4 | — | 0086-key-modes.js |
| kmSync | 3510 | 23 | — | 0086-key-modes.js |
| kmLeave | 3534 | 1 | — | 0086-key-modes.js |
| focusExpr | 3535 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3549 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3568 | 9 | — | 0090-elements-2.js |
| givenExpr | 3584 | 32 | — | 0090-elements-2.js |
| normalizeField | 3616 | 7 | — | 0090-elements-2.js |
| noteField | 3633 | 9 | — | 0090-elements-2.js |
| stepField | 3642 | 13 | — | 0090-elements-2.js |
| syncTyping | 3657 | 1 | — | 0090-elements-2.js |
| exprChanged | 3658 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3679 | 1 | — | 0090-elements-2.js |
| asRead | 3680 | 1 | — | 0090-elements-2.js |
| treeProblem | 3682 | 23 | — | 0090-elements-2.js |
| isOpen | 3706 | 1 | — | 0090-elements-2.js |
| updateMathView | 3710 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3743 | 9 | — | 0090-elements-2.js |
| mathMarks | 3755 | 9 | — | 0090-elements-2.js |
| naturalSource | 3770 | 8 | — | 0090-elements-2.js |
| revealAt | 3778 | 10 | — | 0090-elements-2.js |
| revealIn | 3789 | 5 | — | 0090-elements-2.js |
| inputNotes | 3840 | 72 | — | 0090-elements-2.js |
| withNotes | 3914 | 10 | — | 0090-elements-2.js |
| previewFor | 3926 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3951 | 9 | — | 0090-elements-2.js |
| previewRefs | 3963 | 9 | — | 0090-elements-2.js |
| stopPreview | 3974 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3975 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4014 | 17 | — | 0090-elements-2.js |
| resultOf | 4033 | 1 | — | 0090-elements-2.js |
| shownText | 4034 | 6 | — | 0090-elements-2.js |
| displayResult | 4040 | 7 | — | 0090-elements-2.js |
| typedAgain | 4051 | 5 | — | 0090-elements-2.js |
| copyResultText | 4056 | 5 | — | 0090-elements-2.js |
| latexOf | 4064 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4098 | 20 | — | 0090-elements-2.js |
| ungroupText | 4120 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4126 | 4 | — | 0090-elements-2.js |
| resultText | 4130 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4141 | 40 | — | 0090-elements-2.js |
| supText | 4194 | 1 | — | 0090-elements-2.js |
| topApprox | 4196 | 13 | — | 0090-elements-2.js |
| answerWords | 4212 | 6 | — | 0090-elements-2.js |
| resultLines | 4219 | 7 | — | 0090-elements-2.js |
| hasUnits | 4227 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4235 | 7 | — | 0090-elements-2.js |
| numberNodes | 4245 | 41 | — | 0090-elements-2.js |
| plainInto | 4287 | 14 | — | 0090-elements-2.js |
| groupText | 4307 | 14 | — | 0090-elements-2.js |
| mathWords | 4325 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4389 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4420 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4457 | 7 | — | 0090-elements-2.js |
| showResult | 4464 | 20 | — | 0090-elements-2.js |
| showReply | 4484 | 1 | — | 0090-elements-2.js |
| fitLines | 4487 | 34 | — | 0090-elements-2.js |
| isMathWord | 4524 | 1 | — | 0090-elements-2.js |
| mathResult | 4527 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4738 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4739 | 6 | — | 0090-elements-2.js |
| argName | 4825 | 8 | — | 0090-elements-2.js |
| argNames | 4833 | 1 | — | 0090-elements-2.js |
| kindText | 4834 | 7 | — | 0090-elements-2.js |
| localMessage | 4843 | 16 | — | 0090-elements-2.js |
| sayable | 4867 | 1 | — | 0090-elements-2.js |
| POLE | 4868 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4869 | 1 | — | 0090-elements-2.js |
| typedCall | 4871 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4875 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4886 | 1 | — | 0100-giac-1.js |
| casKind | 4890 | 4 | — | 0100-giac-1.js |
| lateReply | 4894 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4896 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4909 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4910 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4920 | 7 | — | 0100-giac-1.js |
| casHint | 4928 | 13 | — | 0100-giac-1.js |
| casLoad | 4944 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4948 | 9 | — | 0100-giac-1.js |
| casFailText | 4959 | 1 | — | 0100-giac-1.js |
| casPlain | 4966 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4967 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4972 | 6 | — | 0100-giac-1.js |
| casChecks | 4981 | 1 | — | 0100-giac-1.js |
| casSame | 4982 | 1 | — | 0100-giac-1.js |
| casClose | 4982 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4983 | 1 | — | 0100-giac-1.js |
| casCheck | 4983 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4990 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5020 | 21 | — | 0100-giac-1.js |
| casAngled | 5046 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5052 | 16 | — | 0100-giac-1.js |
| casSigned | 5071 | 9 | — | 0100-giac-1.js |
| casTry | 5081 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5229 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5252 | 65 | — | 0100-giac-1.js |
| whyNone | 5318 | 6 | — | 0100-giac-1.js |
| topArgs | 5325 | 10 | — | 0100-giac-1.js |
| orderNote | 5337 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5340 | 1 | — | 0100-giac-1.js |
| engineForm | 5341 | 1 | — | 0100-giac-1.js |
| exactAgain | 5352 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5363 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5401 | 15 | — | 0100-giac-1.js |
| quantityName | 5416 | 1 | — | 0100-giac-1.js |
| dimText | 5418 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5430 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5440 | 11 | — | 0100-giac-1.js |
| targetOf | 5452 | 19 | — | 0100-giac-1.js |
| dimSum | 5472 | 1 | — | 0100-giac-1.js |
| powersOf | 5473 | 1 | — | 0100-giac-1.js |
| sourceOf | 5475 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5494 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5495 | 1 | — | 0100-giac-1.js |
| otherKind | 5496 | 1 | — | 0100-giac-1.js |
| nearKind | 5499 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5557 | 25 | — | 0100-giac-1.js |
| showPreview | 5590 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5602 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5603 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5604 | 39 | — | 0100-giac-1.js |
| inchHint | 5646 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5660 | 1 | — | 0100-giac-1.js |
| symbolNote | 5663 | 21 | — | 0100-giac-1.js |
| inNote | 5685 | 4 | — | 0100-giac-1.js |
| inchNote | 5689 | 10 | — | 0100-giac-1.js |
| cutMessage | 5700 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5722 | 1 | — | 0100-giac-1.js |
| fieldStep | 5723 | 1 | — | 0100-giac-1.js |
| later | 5724 | 1 | — | 0100-giac-1.js |
| waits | 5725 | 1 | — | 0100-giac-1.js |
| commit | 5746 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5765 | 5 | — | 0100-giac-1.js |
| unanswered | 5772 | 7 | — | 0100-giac-1.js |
| exactCame | 5782 | 3 | — | 0100-giac-1.js |
| commitWork | 5785 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6070 | 1 | — | 0100-giac-1.js |
| keptStale | 6071 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6075 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6079 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6089 | 12 | — | 0100-giac-1.js |
| keepLine | 6101 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6142 | 20 | — | 0100-giac-1.js |
| releaseKept | 6164 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6196 | 1 | — | 0100-giac-1.js |
| keptCut | 6203 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6254 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6279 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6312 | 16 | — | 0100-giac-1.js |
| definitionKept | 6330 | 23 | — | 0100-giac-1.js |
| definitionMade | 6353 | 11 | — | 0100-giac-1.js |
| setInput | 6364 | 12 | — | 0100-giac-1.js |
| hasAns | 6382 | 1 | — | 0110-giac-2.js |
| ansResolved | 6383 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6404 | 7 | — | 0110-giac-2.js |
| announce | 6436 | 7 | — | 0110-giac-2.js |
| formBoxes | 6469 | 1 | — | 0110-giac-2.js |
| cfRow | 6471 | 1 | — | 0110-giac-2.js |
| cfCol | 6472 | 1 | — | 0110-giac-2.js |
| cfOp | 6473 | 1 | — | 0110-giac-2.js |
| cfBig | 6474 | 1 | — | 0110-giac-2.js |
| cfT | 6475 | 1 | — | 0110-giac-2.js |
| cfLbl | 6476 | 1 | — | 0110-giac-2.js |
| textWidth | 6576 | 1 | — | 0110-giac-2.js |
| cfTeX | 6578 | 1 | — | 0110-giac-2.js |
| renderTeX | 6579 | 4 | — | 0110-giac-2.js |
| scanBox | 6587 | 11 | — | 0110-giac-2.js |
| boxText | 6599 | 5 | — | 0110-giac-2.js |
| asUnknown | 6607 | 5 | — | 0110-giac-2.js |
| formUnknown | 6615 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6617 | 9 | — | 0110-giac-2.js |
| formVar | 6627 | 5 | — | 0110-giac-2.js |
| formValue | 6632 | 10 | — | 0110-giac-2.js |
| eqNames | 6643 | 4 | — | 0110-giac-2.js |
| countEq | 6647 | 1 | — | 0110-giac-2.js |
| formProblems | 6649 | 36 | — | 0110-giac-2.js |
| formMissing | 6686 | 9 | — | 0110-giac-2.js |
| openForm | 6696 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6819 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6881 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6905 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6955 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6959 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6994 | 7 | — | 0110-giac-2.js |
| showCellPos | 7001 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7006 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7035 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7045 | 1 | — | 0110-giac-2.js |
| buildEquations | 7046 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7080 | 2 | — | 0110-giac-2.js |
| removeEquation | 7082 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7093 | 6 | — | 0110-giac-2.js |
| eqSide | 7100 | 5 | — | 0110-giac-2.js |
| solveExpr | 7105 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7119 | 4 | — | 0110-giac-2.js |
| closeForm | 7123 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7135 | 4 | — | 0110-giac-2.js |
| focusBox | 7142 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7151 | 11 | — | 0110-giac-2.js |
| formEnter | 7165 | 17 | — | 0110-giac-2.js |
| formChanged | 7182 | 68 | — | 0110-giac-2.js |
| revealResult | 7254 | 14 | — | 0110-giac-2.js |
| formInsert | 7269 | 17 | — | 0110-giac-2.js |
| formCalculate | 7286 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7319 | 8 | — | 0110-giac-2.js |
| formRestore | 7327 | 8 | — | 0110-giac-2.js |
| formRemember | 7336 | 19 | — | 0110-giac-2.js |
| keepDraft | 7358 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7363 | 5 | — | 0110-giac-2.js |
| formStep | 7369 | 14 | — | 0110-giac-2.js |
| formClear | 7383 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7394 | 23 | — | 0110-giac-2.js |
| matrixCells | 7418 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7428 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7441 | 8 | — | 0110-giac-2.js |
| tableIn | 7458 | 18 | — | 0110-giac-2.js |
| splitRow | 7476 | 1 | — | 0110-giac-2.js |
| pasteValue | 7492 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7500 | 10 | — | 0110-giac-2.js |
| pastedValues | 7511 | 7 | — | 0110-giac-2.js |
| pastedCells | 7519 | 8 | — | 0110-giac-2.js |
| pasteText | 7529 | 6 | — | 0110-giac-2.js |
| clipApi | 7538 | 1 | — | 0110-giac-2.js |
| clipShow | 7541 | 4 | — | 0110-giac-2.js |
| clipLook | 7545 | 8 | — | 0110-giac-2.js |
| clipPaste | 7553 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7566 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7635 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7644 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7673 | 27 | — | 0110-giac-2.js |
| parseBlock | 7701 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7715 | 21 | — | 0110-giac-2.js |
| formPaste | 7736 | 28 | — | 0110-giac-2.js |
| splitTop | 7766 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7777 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7820 | 9 | — | 0110-giac-2.js |
| hasX | 7835 | 1 | — | 0110-giac-2.js |
| r6 | 7836 | 1 | — | 0110-giac-2.js |
| eqVars | 7837 | 4 | — | 0110-giac-2.js |
| formGraphable | 7841 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7861 | 12 | — | 0110-giac-2.js |
| around | 7873 | 1 | — | 0110-giac-2.js |
| pairText | 7875 | 1 | — | 0110-giac-2.js |
| formGraph | 7876 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7960 | 11 | — | 0120-giac-3.js |
| plotSystem | 7972 | 15 | — | 0120-giac-3.js |
| matrixRows | 7998 | 15 | — | 0120-giac-3.js |
| graphRoute | 8013 | 39 | — | 0120-giac-3.js |
| graphOf | 8052 | 23 | — | 0120-giac-3.js |
| graphLabel | 8076 | 2 | — | 0120-giac-3.js |
| plottable | 8083 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8092 | 1 | — | 0120-giac-3.js |
| beforeClose | 8094 | 4 | — | 0120-giac-3.js |
| selectBox | 8100 | 17 | — | 0120-giac-3.js |
| firstPart | 8119 | 1 | — | 0120-giac-3.js |
| referenceParts | 8133 | 1 | — | 0120-giac-3.js |
| referenceText | 8134 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8135 | 1 | — | 0120-giac-3.js |
| lineRefs | 8137 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8138 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8165 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8187 | 1 | — | 0120-giac-3.js |
| asValue | 8190 | 1 | — | 0120-giac-3.js |
| refsPut | 8192 | 23 | — | 0120-giac-3.js |
| putAns | 8221 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8232 | 1 | — | 0120-giac-3.js |
| isOwnName | 8243 | 1 | — | 0120-giac-3.js |
| ansApart | 8244 | 1 | — | 0120-giac-3.js |
| ansFixed | 8245 | 12 | — | 0120-giac-3.js |
| ansNot | 8257 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8271 | 1 | — | 0120-giac-3.js |
| hasConstant | 8304 | 4 | — | 0120-giac-3.js |
| rowValue | 8309 | 9 | — | 0120-giac-3.js |
| wrapValue | 8323 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8326 | 7 | — | 0120-giac-3.js |
| roundHowText | 8334 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8340 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8346 | 1 | — | 0120-giac-3.js |
| sureZeros | 8351 | 5 | — | 0120-giac-3.js |
| farFrom | 8357 | 8 | — | 0120-giac-3.js |
| halfUlp | 8366 | 1 | — | 0120-giac-3.js |
| keptValue | 8374 | 11 | — | 0120-giac-3.js |
| applyUnc | 8387 | 1 | — | 0120-giac-3.js |
| settlePM | 8392 | 1 | — | 0120-giac-3.js |
| settleUnc | 8397 | 24 | — | 0120-giac-3.js |
| pmRight | 8438 | 1 | — | 0120-giac-3.js |
| lossKind | 8439 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8454 | 1 | — | 0120-giac-3.js |
| lossFound | 8458 | 18 | — | 0120-giac-3.js |
| settleLoss | 8478 | 35 | — | 0120-giac-3.js |
| lossPreview | 8515 | 6 | — | 0120-giac-3.js |
| decParts | 8523 | 1 | — | 0120-giac-3.js |
| sigDigits | 8525 | 1 | — | 0120-giac-3.js |
| roundSig | 8527 | 1 | — | 0120-giac-3.js |
| decAgree | 8529 | 1 | — | 0120-giac-3.js |
| curPrecision | 8531 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8535 | 1 | — | 0120-giac-3.js |
| ansBack | 8551 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8569 | 1 | — | 0120-giac-3.js |
| bigGet | 8575 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8578 | 1 | — | 0120-giac-3.js |
| bigTried | 8579 | 1 | — | 0120-giac-3.js |
| hpGet | 8580 | 1 | — | 0120-giac-3.js |
| selUnc | 8584 | 5 | — | 0120-giac-3.js |
| lineUsable | 8590 | 1 | — | 0120-giac-3.js |
| refApprox | 8592 | 7 | — | 0120-giac-3.js |
| refineRefs | 8603 | 36 | — | 0120-giac-3.js |
| askExact | 8649 | 8 | — | 0120-giac-3.js |
| askValue | 8657 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8673 | 23 | — | 0120-giac-3.js |
| knowSure | 8698 | 26 | — | 0120-giac-3.js |
| sureRefs | 8725 | 6 | — | 0120-giac-3.js |
| lineAgain | 8736 | 1 | — | 0120-giac-3.js |
| ungrouped | 8737 | 1 | — | 0120-giac-3.js |
| bigExact | 8738 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8779 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8791 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8797 | 4 | — | 0120-giac-3.js |
| insertResult | 8802 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8841 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8850 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8852 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8858 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8859 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8867 | 1 | — | 0120-giac-3.js |
| renderHistory | 8875 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8914 | 4 | — | 0120-giac-3.js |
| drawOlder | 8918 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8933 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8937 | 12 | — | 0120-giac-3.js |
| historyItem | 8950 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9013 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9039 | 16 | — | 0120-giac-3.js |
| oneItems | 9062 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9063 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9064 | 11 | — | 0120-giac-3.js |
| oneLines | 9075 | 14 | — | 0120-giac-3.js |
| edgeFade | 9091 | 6 | — | 0120-giac-3.js |
| fadeSel | 9101 | 1 | — | 0120-giac-3.js |
| fadesIn | 9102 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9115 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9127 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9158 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9210 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9211 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9219 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9254 | 1 | — | 0120-giac-3.js |
| historyMenu | 9255 | 93 | — | 0120-giac-3.js |
| functionOfX | 9351 | 8 | — | 0120-giac-3.js |
| outerParens | 9360 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9379 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9438 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9448 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9458 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9471 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9476 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9488 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9490 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9503 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9506 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9526 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9532 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9533 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9540 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9570 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9571 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9575 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9593 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9711 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9759 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9950 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10012 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10047 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10068 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11182 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11196 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11199 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11205 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11206 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11223 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11227 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11228 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11240 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11250 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11312 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11352 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11485 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11527 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11534 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11535 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11547 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11548 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11549 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11550 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11556 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11582 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11596 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11603 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11619 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11688 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11730 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11739 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11748 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11757 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11767 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11783 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11791 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11797 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11813 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11818 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11830 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11831 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11833 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11836 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11842 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11855 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11856 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11858 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11865 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11886 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11897 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11902 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11923 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11933 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11943 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11950 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11958 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11959 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12008 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12012 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12022 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12071 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12089 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12090 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12091 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12092 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12095 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12100 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12107 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12110 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12123 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12125 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12136 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12144 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12172 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12174 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12188 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12204 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12238 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12252 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12259 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12260 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12272 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12277 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12439 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12449 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12467 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12476 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12497 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12503 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12524 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12530 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12540 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12555 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12587 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12592 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12631 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12661 | 4 | — | 0150-a-line-of-the.js |
| layers | 12665 | 17 | — | 0150-a-line-of-the.js |
| panel | 12684 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12729 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12804 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12812 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12829 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12880 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12910 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12937 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12942 | 14 | — | 0160-examples.js |
| runStarter | 12956 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12966 | 1 | — | 0160-examples.js |
| useExample | 13108 | 4 | — | 0160-examples.js |
| openExamples | 13112 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13148 | 8 | — | 0170-catalogs.js |
| readCatalog | 13163 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13229 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13237 | 7 | — | 0170-catalogs.js |
| catName | 13285 | 1 | — | 0170-catalogs.js |
| openCatalog | 13455 | 68 | — | 0170-catalogs.js |
| localName | 13528 | 8 | — | 0170-catalogs.js |
| catalogRow | 13536 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13576 | 6 | — | 0170-catalogs.js |
| argSep | 13584 | 1 | — | 0170-catalogs.js |
| syntaxText | 13585 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13596 | 4 | — | 0170-catalogs.js |
| useItem | 13600 | 5 | — | 0170-catalogs.js |
| unitText | 13643 | 5 | — | 0170-catalogs.js |
| loadSugData | 13648 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13655 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13683 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13699 | 15 | — | 0170-catalogs.js |
| unitsIn | 13716 | 14 | — | 0170-catalogs.js |
| unitNote | 13730 | 1 | — | 0170-catalogs.js |
| conversionChips | 13770 | 13 | — | 0170-catalogs.js |
| nameChips | 13785 | 40 | — | 0170-catalogs.js |
| unitCategory | 13826 | 4 | — | 0170-catalogs.js |
| showSuggest | 13830 | 11 | — | 0170-catalogs.js |
| applySuggest | 13842 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13869 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13911 | 62 | — | 0170-catalogs.js |
| argContext | 13979 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13997 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14034 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14066 | 1 | — | 0180-plot.js |
| topParts | 14068 | 12 | — | 0180-plot.js |
| topEquals | 14081 | 9 | — | 0180-plot.js |
| polarText | 14091 | 1 | — | 0180-plot.js |
| lineItems | 14093 | 28 | — | 0180-plot.js |
| equal2dKey | 14125 | 1 | — | 0180-plot.js |
| equal2dFor | 14126 | 9 | — | 0180-plot.js |
| plotItems | 14135 | 7 | — | 0180-plot.js |
| itemDefines | 14145 | 1 | — | 0180-plot.js |
| boxKind | 14160 | 1 | — | 0180-plot.js |
| tRange | 14162 | 1 | — | 0180-plot.js |
| sampleCurve | 14164 | 28 | — | 0180-plot.js |
| marchCells | 14194 | 48 | — | 0180-plot.js |
| gridAxis | 14242 | 1 | — | 0180-plot.js |
| computeImplicit | 14244 | 50 | — | 0180-plot.js |
| implicitWindow | 14295 | 8 | — | 0180-plot.js |
| shownExpr | 14306 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14318 | 1 | — | 0190-sliders.js |
| fkLetters | 14321 | 4 | — | 0190-sliders.js |
| sliderLetters | 14325 | 10 | — | 0190-sliders.js |
| withSliders | 14336 | 4 | — | 0190-sliders.js |
| sliderOf | 14343 | 9 | — | 0190-sliders.js |
| sliderSet | 14352 | 5 | — | 0190-sliders.js |
| sliderValues | 14357 | 5 | — | 0190-sliders.js |
| sliderShown | 14362 | 1 | — | 0190-sliders.js |
| sliderBox | 14365 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14493 | 22 | — | 0190-sliders.js |
| sliderGif | 14517 | 39 | — | 0190-sliders.js |
| frameWithBand | 14557 | 12 | — | 0190-sliders.js |
| closedCurve | 14571 | 6 | — | 0190-sliders.js |
| selfCrossings | 14583 | 35 | — | 0190-sliders.js |
| crossesItself | 14618 | 40 | — | 0190-sliders.js |
| polarCover | 14667 | 42 | — | 0190-sliders.js |
| overlapShare | 14709 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14749 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14780 | 1 | — | 0190-sliders.js |
| curveValue | 14781 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14802 | 23 | — | 0190-sliders.js |
| computeCurves | 14825 | 12 | — | 0190-sliders.js |
| curvesBox | 14838 | 8 | — | 0190-sliders.js |
| drawCurves | 14846 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14866 | 10 | — | 0190-sliders.js |
| openPlot | 14876 | 213 | — | 0190-sliders.js |
| openPlotWith | 15097 | 30 | — | 0190-sliders.js |
| askEngine | 15132 | 4 | — | 0190-sliders.js |
| askNumber | 15141 | 4 | — | 0190-sliders.js |
| askText | 15147 | 1 | — | 0190-sliders.js |
| withoutC | 15151 | 8 | — | 0190-sliders.js |
| applyPending | 15160 | 45 | — | 0190-sliders.js |
| compute | 15205 | 98 | — | 0190-sliders.js |
| autoView | 15303 | 50 | — | 0190-sliders.js |
| ctlRoom | 15354 | 4 | — | 0190-sliders.js |
| withoutRoom | 15359 | 5 | — | 0190-sliders.js |
| gifRoom | 15365 | 5 | — | 0190-sliders.js |
| niceStep | 15370 | 6 | — | 0190-sliders.js |
| fmt | 15377 | 7 | — | 0190-sliders.js |
| gridValues | 15386 | 8 | — | 0190-sliders.js |
| viewOk | 15395 | 4 | — | 0190-sliders.js |
| draw | 15399 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15510 | 27 | — | 0190-sliders.js |
| shortValue | 15539 | 10 | — | 0190-sliders.js |
| zoom | 15549 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15580 | 134 | — | 0190-sliders.js |
| showPoint | 15714 | 22 | — | 0190-sliders.js |
| setItems | 15737 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15769 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15817 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15818 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15823 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15839 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15843 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15844 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15859 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15888 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15902 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15927 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15989 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15994 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15995 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15997 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16001 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16013 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16027 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16033 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16042 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16068 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16086 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16110 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16122 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16131 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16134 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16136 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16144 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16164 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16187 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16195 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16197 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16211 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16237 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16239 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16245 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16267 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16269 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16289 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16312 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16318 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16325 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16347 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16378 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16384 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16394 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16426 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16446 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16448 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16458 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16476 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16484 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16491 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16508 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16520 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16533 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16535 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16540 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16546 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16547 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16549 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16550 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16557 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16567 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16575 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16627 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16648 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16653 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16661 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16676 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16708 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16777 | 65 | — | 0230-area.js |
| syncAreaBox | 16843 | 8 | — | 0230-area.js |
| setAreaOpen | 16853 | 11 | — | 0230-area.js |
| revToggled | 16866 | 11 | — | 0230-area.js |
| revFailed | 16885 | 6 | — | 0230-area.js |
| revLit | 16891 | 1 | — | 0230-area.js |
| revTo3d | 16892 | 25 | — | 0230-area.js |
| revHint | 16919 | 13 | — | 0230-area.js |
| revReady | 16934 | 7 | — | 0230-area.js |
| buildShapes | 16945 | 27 | — | 0230-area.js |
| buildShapes2d | 16972 | 1 | — | 0230-area.js |
| drawShape2d | 16975 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16987 | 23 | — | 0230-area.js |
| areaG | 17010 | 1 | — | 0230-area.js |
| areaTyped | 17014 | 1 | — | 0230-area.js |
| areaPairChanged | 17015 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17087 | 16 | — | 0230-area.js |
| findCrossings | 17107 | 44 | — | 0230-area.js |
| crossingsOver | 17154 | 12 | — | 0230-area.js |
| short | 17167 | 1 | — | 0230-area.js |
| splitRoots | 17169 | 8 | — | 0230-area.js |
| computeArea | 17180 | 12 | — | 0230-area.js |
| areaNotDrawn | 17193 | 10 | — | 0230-area.js |
| areaKey | 17204 | 4 | — | 0230-area.js |
| showAreaMode | 17208 | 7 | — | 0230-area.js |
| setAreaMode | 17215 | 11 | — | 0230-area.js |
| revealArea | 17227 | 9 | — | 0230-area.js |
| computeAreaOnly | 17237 | 95 | — | 0230-area.js |
| seriesY | 17334 | 11 | — | 0230-area.js |
| drawArea | 17345 | 88 | — | 0230-area.js |
| fmtK | 17434 | 5 | — | 0230-area.js |
| revState | 17440 | 4 | — | 0230-area.js |
| revUndoable | 17444 | 12 | — | 0230-area.js |
| revRestore | 17456 | 7 | — | 0230-area.js |
| revOpen | 17464 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17483 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17484 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17486 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17491 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17503 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17506 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17519 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17534 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17583 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17590 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17597 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17608 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17631 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17652 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17666 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17676 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17680 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17735 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17737 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17883 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17910 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18001 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18147 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18179 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18192 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18208 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18209 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18211 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18223 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18236 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18243 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18247 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18258 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18464 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18481 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18647 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18665 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18668 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18692 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18712 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18719 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18744 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18757 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18823 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18936 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18971 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18984 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19014 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19036 | 1 | — | 0260-volume.js |
| shapeTo3d | 19038 | 7 | — | 0260-volume.js |
| buildVolume3d | 19045 | 146 | — | 0260-volume.js |
| volumeAuto | 19193 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19205 | 7 | — | 0260-volume.js |
| drawSphere | 19214 | 26 | — | 0260-volume.js |
| clearVolume | 19241 | 8 | — | 0260-volume.js |
| setVolumeShade | 19251 | 15 | — | 0260-volume.js |
| solidNow | 19274 | 7 | — | 0260-volume.js |
| showSolidValues | 19281 | 17 | — | 0260-volume.js |
| solidRefresh | 19299 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19304 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19311 | 30 | — | 0260-volume.js |
| volumeSetup | 19342 | 10 | — | 0260-volume.js |
| realRegion | 19362 | 10 | — | 0260-volume.js |
| findRealRegion | 19372 | 58 | — | 0260-volume.js |
| signChanges | 19431 | 9 | — | 0260-volume.js |
| polar | 19440 | 1 | — | 0260-volume.js |
| regionExpr | 19443 | 6 | — | 0260-volume.js |
| regionNumeric | 19451 | 10 | — | 0260-volume.js |
| regionDigits | 19462 | 1 | — | 0260-volume.js |
| regionExact | 19468 | 1 | — | 0260-volume.js |
| regionIntegral | 19471 | 8 | — | 0260-volume.js |
| aboutValue | 19480 | 1 | — | 0260-volume.js |
| computeVolume | 19483 | 32 | — | 0260-volume.js |
| encOffer | 19518 | 9 | — | 0260-volume.js |
| computeSurface | 19529 | 71 | — | 0260-volume.js |
| encD | 19623 | 1 | — | 0260-volume.js |
| encGrid | 19625 | 5 | — | 0260-volume.js |
| encParts | 19631 | 22 | — | 0260-volume.js |
| encEdge | 19655 | 14 | — | 0260-volume.js |
| nearSimples | 19670 | 12 | — | 0260-volume.js |
| nearSimple | 19682 | 1 | — | 0260-volume.js |
| shiftSq | 19684 | 1 | — | 0260-volume.js |
| encValues | 19686 | 1 | — | 0260-volume.js |
| encRound | 19688 | 39 | — | 0260-volume.js |
| encRect | 19729 | 33 | — | 0260-volume.js |
| encSum | 19764 | 28 | — | 0260-volume.js |
| encNumeric | 19794 | 6 | — | 0260-volume.js |
| encText | 19801 | 12 | — | 0260-volume.js |
| encExpr | 19815 | 13 | — | 0260-volume.js |
| encIntegral | 19830 | 20 | — | 0260-volume.js |
| encRegion | 19853 | 34 | — | 0260-volume.js |
| computeEnclosed | 19888 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19978 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19979 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19992 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20004 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20025 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20027 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20127 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20200 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20217 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20217 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20219 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20227 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20242 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20250 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20256 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20291 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20301 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20313 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20397 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20403 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20412 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20491 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20493 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20502 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20527 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20558 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20624 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20644 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20657 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20668 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20669 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20675 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20733 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20734 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20734 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20735 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20736 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20737 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20738 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20775 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20789 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20790 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20796 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20820 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20829 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20864 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20871 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20874 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20881 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20899 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20906 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20934 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20940 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20941 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21131 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21144 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21194 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21202 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21218 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21252 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21270 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21271 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21278 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21284 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21296 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21301 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21316 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21335 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21356 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21406 | 10 | — | 0290-3d-plot-1.js |
| labText | 21417 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21420 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21421 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21432 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21447 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21452 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21471 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21486 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21515 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21517 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21519 | 1 | — | 0290-3d-plot-1.js |
| digits | 21521 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21531 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21535 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21542 | 29 | — | 0290-3d-plot-1.js |
| digText | 21572 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21581 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21583 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21585 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21589 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21601 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21681 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21690 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21706 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21713 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21886 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21913 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21942 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21963 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21975 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21988 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22001 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22059 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22062 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22091 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22169 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22200 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22241 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22286 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22293 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22299 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22308 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22313 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22319 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22320 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22321 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22325 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22326 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22327 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22335 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22387 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22411 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22468 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22498 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22531 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22555 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22562 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22621 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22628 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22839 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22858 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22901 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22904 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22905 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22907 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22911 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22917 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23032 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23081 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23101 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23236 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23249 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23306 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23427 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23592 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23635 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23836 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23857 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23859 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23870 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23889 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23920 | 1 | — | 0310-3d-plot-3.js |
| pp | 23922 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23925 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23932 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23942 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23949 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23987 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24027 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24035 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24042 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24072 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24074 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24081 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24098 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24112 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24187 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24302 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24372 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24401 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24454 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24479 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24538 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24550 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24802 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24806 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25593 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25606 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25627 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25658 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25878 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25879 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25881 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25890 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25891 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25893 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25896 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25897 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25903 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25914 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25915 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25928 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25961 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25975 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25995 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26018 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26042 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26062 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26079 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26084 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26090 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26104 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26105 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26122 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26148 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26162 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26186 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26199 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26226 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26770 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26776 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26780 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26781 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26782 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26788 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26807 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26865 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26869 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26875 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26883 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26896 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27101 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27158 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27161 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27164 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27165 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27166 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27192 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27199 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27211 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27220 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27240 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27263 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27269 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27273 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27292 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27330 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27374 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27408 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27410 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27411 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27417 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27419 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27431 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27444 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27456 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27467 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27486 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27499 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27521 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27528 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27540 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27545 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27590 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27618 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27633 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27681 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27929 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27954 | 14 | — | 0380-user-definitions.js |
| noteNames | 27969 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27988 | 8 | — | 0380-user-definitions.js |
| noArgument | 27997 | 1 | — | 0380-user-definitions.js |
| savedForm | 27999 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28004 | 30 | — | 0380-user-definitions.js |
| renameDef | 28038 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28049 | 5 | — | 0380-user-definitions.js |
| defsNow | 28087 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28093 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28109 | 1 | — | 0380-user-definitions.js |
| openDefs | 28110 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28265 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28273 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28292 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28320 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28330 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28331 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28340 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28351 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28361 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28405 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28426 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28438 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28451 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28464 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28465 | 28 | — | 0400-history-search-selection.js |
| selKey | 28498 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28499 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28523 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28548 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28556 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28585 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28592 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28606 | 15 | — | 0400-history-search-selection.js |
| selMore | 28621 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28694 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28699 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28711 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28712 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28728 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28737 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28767 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28781 | 7 | — | 0410-memory-keys.js |
| showMemory | 28788 | 12 | — | 0410-memory-keys.js |
| memOp | 28806 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28825 | 1 | — | 0410-memory-keys.js |
| memRecall | 28834 | 3 | — | 0410-memory-keys.js |
| memAdd | 28839 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28909 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28923 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28940 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28945 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28962 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28972 | 5 | — | 0420-what-is-new.js |
| CARDS | 28979 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28987 | 5 | — | 0420-what-is-new.js |
| closeNews | 28994 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28995 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29039 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29062 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29063 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29066 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29077 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29079 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29107 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29113 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29121 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29126 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29135 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29185 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29187 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29203 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29213 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29223 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29231 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29233 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29254 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29276 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29294 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29303 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29320 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29323 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29329 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29338 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29348 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29359 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29384 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29388 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29395 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29416 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29417 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29431 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29437 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29443 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29458 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29562 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29569 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29597 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29603 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29612 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29619 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29626 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29632 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29637 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29642 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29643 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29644 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29653 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29658 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29669 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29676 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29700 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29703 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29720 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29751 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29761 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29766 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29769 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29772 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29776 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29787 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29806 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30028 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30045 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30047 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30055 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30059 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30066 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30075 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30082 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30089 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30112 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30113 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30117 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30129 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30143 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30205 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30238 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30325 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30338 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30375 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30377 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30379 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30382 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30389 | 1 | — | 0440-everyday-calculations.js |
| grown | 30392 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30394 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30473 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30475 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30514 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30521 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30523 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30524 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30526 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30526 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30528 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30530 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30533 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30537 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30537 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30539 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30540 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30541 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30543 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30545 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30558 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30562 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30563 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30567 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30626 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30636 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30646 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30744 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30818 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30867 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30944 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30988 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30998 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31058 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31065 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31067 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31087 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31088 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31089 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31091 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31094 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31095 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31141 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31156 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31160 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31166 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31172 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31219 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31235 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31237 | 5 | — | 0460-statistics-1.js |
| statNum | 31243 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31258 | 5 | — | 0460-statistics-1.js |
| statVal | 31267 | 4 | — | 0460-statistics-1.js |
| statPlain | 31279 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31290 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31302 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31314 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31327 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31334 | 4 | — | 0460-statistics-1.js |
| statMedian | 31344 | 1 | — | 0460-statistics-1.js |
| statSum | 31348 | 5 | — | 0460-statistics-1.js |
| statOne | 31354 | 17 | — | 0460-statistics-1.js |
| allSame | 31374 | 1 | — | 0460-statistics-1.js |
| statLine | 31377 | 17 | — | 0460-statistics-1.js |
| statR2 | 31396 | 10 | — | 0460-statistics-1.js |
| statModels | 31407 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31524 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31538 | 1 | — | 0460-statistics-1.js |
| notePut | 31539 | 1 | — | 0460-statistics-1.js |
| noteSum | 31540 | 1 | — | 0460-statistics-1.js |
| cellPut | 31543 | 1 | — | 0460-statistics-1.js |
| cellSum | 31544 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31545 | 21 | — | 0460-statistics-1.js |
| slipKey | 31594 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31596 | 155 | — | 0460-statistics-1.js |
| importDecode | 31768 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31786 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31807 | 7 | — | 0460-statistics-1.js |
| importParse | 31815 | 33 | — | 0460-statistics-1.js |
| importFailText | 31848 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31862 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31877 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31953 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31977 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31983 | 2 | — | 0460-statistics-1.js |
| noteWord | 31987 | 1 | — | 0460-statistics-1.js |
| noteUses | 31989 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32003 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32693 | 9 | — | 0470-statistics-2.js |
| DISTS | 32703 | 7 | — | 0470-statistics-2.js |
| distCheck | 32712 | 7 | — | 0470-statistics-2.js |
| distPdf | 32720 | 14 | — | 0470-statistics-2.js |
| distMoments | 32755 | 7 | — | 0470-statistics-2.js |
| distRange | 32762 | 8 | — | 0470-statistics-2.js |
| distExpr | 32776 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32791 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32811 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32854 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32882 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32898 | 8 | — | 0470-statistics-2.js |
| tickNum | 32906 | 1 | — | 0470-statistics-2.js |
| binStep | 32910 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32921 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32923 | 1 | — | 0470-statistics-2.js |
| statsNow | 32929 | 1 | — | 0470-statistics-2.js |
| statsWith | 32936 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32948 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32971 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32985 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33739 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33745 | 5 | — | 0470-statistics-2.js |
| unitKind | 33763 | 1 | — | 0470-statistics-2.js |
| convUnits | 33766 | 1 | — | 0470-statistics-2.js |
| unitShort | 33768 | 1 | — | 0470-statistics-2.js |
| unitName | 33770 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33772 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33773 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33775 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33777 | 4 | — | 0470-statistics-2.js |
| plainText | 33787 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33789 | 6 | — | 0470-statistics-2.js |
| currencySign | 33796 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33803 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33809 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33811 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33814 | 1 | — | 0470-statistics-2.js |
| unitParts | 33816 | 13 | — | 0470-statistics-2.js |
| unitWords | 33830 | 1 | — | 0470-statistics-2.js |
| unitFind | 33832 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33854 | 33 | — | 0470-statistics-2.js |
| openConverter | 33889 | 5 | — | 0470-statistics-2.js |
| convertPane | 33901 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33908 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34372 | 1 | — | 0480-tools-1.js |
| toolMatches | 34373 | 6 | — | 0480-tools-1.js |
| toolTexts | 34384 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34397 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34406 | 4 | — | 0480-tools-1.js |
| toolMoment | 34415 | 1 | — | 0480-tools-1.js |
| toolCopy | 34416 | 1 | — | 0480-tools-1.js |
| toolKeep | 34417 | 1 | — | 0480-tools-1.js |
| toolMemo | 34419 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34420 | 1 | — | 0480-tools-1.js |
| itApi | 34421 | 8 | — | 0480-tools-1.js |
| loadCAD | 34430 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34436 | 4 | — | 0480-tools-1.js |
| cadApi | 34440 | 12 | — | 0480-tools-1.js |
| openCAD | 34452 | 4 | — | 0480-tools-1.js |
| pickCad | 34458 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34483 | 8 | — | 0480-tools-1.js |
| cadArrived | 34491 | 26 | — | 0480-tools-1.js |
| loadAR | 34518 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34521 | 4 | — | 0480-tools-1.js |
| arApi | 34527 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34534 | 3 | — | 0480-tools-1.js |
| loadTech | 34540 | 4 | — | 0480-tools-1.js |
| jsonOf | 34544 | 1 | — | 0480-tools-1.js |
| techApi | 34545 | 23 | — | 0480-tools-1.js |
| openTech | 34568 | 3 | — | 0480-tools-1.js |
| openToolLine | 34572 | 1 | — | 0480-tools-1.js |
| itKindOf | 34577 | 17 | — | 0480-tools-1.js |
| itWork | 34594 | 4 | — | 0480-tools-1.js |
| itPreview | 34599 | 8 | — | 0480-tools-1.js |
| itCommit | 34608 | 13 | — | 0480-tools-1.js |
| updateItBand | 34624 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34640 | 3 | — | 0480-tools-1.js |
| useTool | 34643 | 11 | — | 0480-tools-1.js |
| toolRow | 34654 | 5 | — | 0480-tools-1.js |
| openTools | 34659 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34725 | 2 | — | 0480-tools-1.js |
| PV | 34728 | 23 | — | 0480-tools-1.js |
| PHYS | 34753 | 146 | — | 0480-tools-1.js |
| typedSig | 34901 | 8 | — | 0480-tools-1.js |
| sigRound | 34913 | 17 | — | 0480-tools-1.js |
| unitShow | 34931 | 1 | — | 0480-tools-1.js |
| supNum | 34932 | 1 | — | 0480-tools-1.js |
| unitDim | 34935 | 8 | — | 0480-tools-1.js |
| closedExpr | 34946 | 1 | — | 0480-tools-1.js |
| physValue | 34947 | 16 | — | 0480-tools-1.js |
| physParse | 34964 | 6 | — | 0480-tools-1.js |
| physAsk | 34983 | 1 | — | 0480-tools-1.js |
| physGate | 34985 | 21 | — | 0480-tools-1.js |
| physSolve | 35006 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35058 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35255 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35256 | 1 | — | 0480-tools-1.js |
| prRng | 35259 | 5 | — | 0480-tools-1.js |
| prGcd | 35264 | 1 | — | 0480-tools-1.js |
| prQ | 35265 | 1 | — | 0480-tools-1.js |
| prQtext | 35266 | 1 | — | 0480-tools-1.js |
| prPoly | 35269 | 9 | — | 0480-tools-1.js |
| prMake | 35279 | 75 | — | 0480-tools-1.js |
| prSteps | 35355 | 1 | — | 0480-tools-1.js |
| prAsk | 35356 | 6 | — | 0480-tools-1.js |
| prAnswer | 35363 | 8 | — | 0480-tools-1.js |
| prParts | 35372 | 7 | — | 0480-tools-1.js |
| prJudge | 35380 | 23 | — | 0480-tools-1.js |
| prHint | 35404 | 11 | — | 0480-tools-1.js |
| prRedo | 35415 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35416 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35417 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35421 | 2 | — | 0480-tools-1.js |
| prIsIT | 35423 | 1 | — | 0480-tools-1.js |
| prSub | 35424 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35425 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35426 | 76 | — | 0480-tools-1.js |
| prAskIT | 35502 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35528 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35540 | 18 | — | 0480-tools-1.js |
| prHintIT | 35559 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35587 | 32 | — | 0480-tools-1.js |
| itGoName | 35735 | 6 | — | 0490-tools-2.js |
| itGo | 35741 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35746 | 23 | — | 0490-tools-2.js |
| openITIndex | 35769 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35783 | 13 | — | 0490-tools-2.js |
| prPrint | 35796 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35806 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35916 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36000 | 1 | — | 0490-tools-2.js |
| cardOf | 36009 | 1 | — | 0490-tools-2.js |
| levelName | 36010 | 1 | — | 0490-tools-2.js |
| openLearn | 36011 | 30 | — | 0490-tools-2.js |
| cardGraph | 36042 | 37 | — | 0490-tools-2.js |
| cardExample | 36083 | 18 | — | 0490-tools-2.js |
| cardSection | 36101 | 1 | — | 0490-tools-2.js |
| symLearned | 36118 | 1 | — | 0490-tools-2.js |
| symDictInto | 36119 | 25 | — | 0490-tools-2.js |
| symExample | 36148 | 7 | — | 0490-tools-2.js |
| symSlider | 36156 | 28 | — | 0490-tools-2.js |
| openSymCard | 36185 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36212 | 33 | — | 0490-tools-2.js |
| openCard | 36246 | 34 | — | 0490-tools-2.js |
| autoArgs | 36281 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36282 | 27 | — | 0490-tools-2.js |
| keyWhere | 36313 | 8 | — | 0490-tools-2.js |
| howShown | 36321 | 1 | — | 0490-tools-2.js |
| howGo | 36322 | 1 | — | 0490-tools-2.js |
| howRow | 36323 | 9 | — | 0490-tools-2.js |
| cardForLine | 36333 | 24 | — | 0490-tools-2.js |
| cardKeys | 36358 | 1 | — | 0490-tools-2.js |
| cardHow | 36363 | 7 | — | 0490-tools-2.js |
| lsE | 36371 | 1 | — | 0490-tools-2.js |
| lsS | 36372 | 1 | — | 0490-tools-2.js |
| ownText | 36374 | 1 | — | 0490-tools-2.js |
| lessonFill | 36385 | 10 | — | 0490-tools-2.js |
| prHow | 36397 | 1 | — | 0490-tools-2.js |
| unitSheet | 36400 | 10 | — | 0490-tools-2.js |
| newestLine | 36413 | 1 | — | 0490-tools-2.js |
| openToolId | 36414 | 1 | — | 0490-tools-2.js |
| open3dTry | 36415 | 7 | — | 0490-tools-2.js |
| needLine | 36422 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36423 | 36 | — | 0490-tools-2.js |
| openAppCard | 36459 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36478 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36483 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36491 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36503 | 8 | — | 0500-lists.js |
| openLists | 36511 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36535 | 2 | — | 0510-result-actions.js |
| copyActs | 36537 | 1 | — | 0510-result-actions.js |
| valueSheet | 36538 | 6 | — | 0510-result-actions.js |
| resultSheet | 36552 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36565 | 7 | — | 0510-result-actions.js |
| keepResult | 36580 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36590 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36766 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36974 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37016 | 1 | — | 0520-settings.js |
| updateChips | 37017 | 12 | — | 0520-settings.js |
| fitBar | 37037 | 6 | — | 0520-settings.js |
| fitEntry | 37062 | 27 | — | 0520-settings.js |
| fieldInSight | 37091 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37101 | 10 | — | 0520-settings.js |
| precisionOther | 37112 | 6 | — | 0520-settings.js |
| cycle | 37118 | 7 | — | 0520-settings.js |
| quickNow | 37129 | 1 | — | 0520-settings.js |
| quickSheet | 37130 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37152 | 6 | — | 0520-settings.js |
| saveSettings | 37163 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37181 | 5 | — | 0530-about.js |
| shareApp | 37187 | 6 | — | 0530-about.js |
| sendFeedback | 37195 | 9 | — | 0530-about.js |
| openAbout | 37204 | 53 | — | 0530-about.js |
| loadLicenses | 37258 | 10 | — | 0530-about.js |
| openLicenses | 37268 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37297 | 1 | — | 0540-pro.js |
| proPrompt | 37303 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37340 | 5 | — | 0540-pro.js |
| openTerms | 37348 | 1 | — | 0540-pro.js |
| cautionLine | 37354 | 4 | — | 0540-pro.js |
| joinSentences | 37359 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37364 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37376 | 1 | — | 0540-pro.js |
| PRO_LINE | 37378 | 24 | — | 0540-pro.js |
| PRO_INFO | 37403 | 32 | — | 0540-pro.js |
| proFeatures | 37439 | 7 | — | 0540-pro.js |
| proIco | 37469 | 6 | — | 0540-pro.js |
| freeFeatures | 37476 | 6 | — | 0540-pro.js |
| openPro | 37482 | 7 | — | 0540-pro.js |
| proStrip | 37493 | 18 | — | 0540-pro.js |
| fillPro | 37511 | 78 | — | 0540-pro.js |
| buyPro | 37589 | 4 | — | 0540-pro.js |
| restorePro | 37593 | 5 | — | 0540-pro.js |
| proChanged | 37599 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37615 | 30 | — | 0550-export.js |
| plainNumber | 37650 | 4 | — | 0550-export.js |
| clearHistImport | 37662 | 4 | histImport | 0550-export.js |
| importHistory | 37666 | 6 | histImport | 0550-export.js |
| csvContext | 37687 | 6 | — | 0550-export.js |
| readContext | 37693 | 13 | — | 0550-export.js |
| mapSnapshot | 37706 | 1 | — | 0550-export.js |
| fitFormOk | 37711 | 1 | — | 0550-export.js |
| histArith | 37712 | 1 | — | 0550-export.js |
| histValueOk | 37713 | 1 | — | 0550-export.js |
| saysExact | 37716 | 1 | — | 0550-export.js |
| keptValueOk | 37717 | 1 | — | 0550-export.js |
| histDec | 37725 | 1 | — | 0550-export.js |
| histKindCell | 37733 | 1 | — | 0550-export.js |
| histValueCell | 37741 | 1 | — | 0550-export.js |
| histSolFits | 37744 | 9 | — | 0550-export.js |
| histValueFits | 37756 | 21 | — | 0550-export.js |
| histToolFromFile | 37781 | 15 | — | 0550-export.js |
| exprForm | 37800 | 1 | — | 0550-export.js |
| histKeyExpr | 37801 | 1 | — | 0550-export.js |
| histFromComma | 37803 | 7 | — | 0550-export.js |
| histFromFile | 37814 | 6 | — | 0550-export.js |
| histExprFromFile | 37823 | 4 | — | 0550-export.js |
| histMinute | 37829 | 1 | — | 0550-export.js |
| histFileSame | 37842 | 23 | — | 0550-export.js |
| histAnswerKey | 37868 | 6 | — | 0550-export.js |
| histSameLine | 37877 | 2 | — | 0550-export.js |
| renumberRead | 37883 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37898 | 6 | — | 0550-export.js |
| parseHistoryFile | 37905 | 98 | — | 0550-export.js |
| histCsvKey | 38028 | 1 | — | 0550-export.js |
| readHistoryFile | 38037 | 85 | histPinned | 0550-export.js |
| historyFileText | 38126 | 1 | — | 0550-export.js |
| exportHistory | 38129 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38153 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38158 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38166 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38176 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38182 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38191 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38209 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38239 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38262 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38274 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38285 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38323 | 7 | — | 0570-back-pause.js |
| resetKeys | 38334 | 5 | — | 0570-back-pause.js |
| resetSheet | 38339 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38364 | 12 | — | 0570-back-pause.js |
| undoReady | 38378 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38382 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38384 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38387 | 7 | — | 0570-back-pause.js |
| resetAll | 38394 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38424 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38433 | 23 | — | 0570-back-pause.js |
| defsOf | 38456 | 1 | — | 0570-back-pause.js |
| namesGone | 38458 | 10 | — | 0570-back-pause.js |
| putBackLater | 38471 | 7 | — | 0570-back-pause.js |
| lostSheet | 38480 | 10 | — | 0570-back-pause.js |
| resetUndo | 38490 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38551 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38560 | 4 | — | 0570-back-pause.js |
| plainObj | 38564 | 1 | — | 0570-back-pause.js |
| keptInner | 38566 | 1 | — | 0570-back-pause.js |
| nameOk | 38568 | 1 | — | 0570-back-pause.js |
| textOk | 38569 | 1 | — | 0570-back-pause.js |
| defVarOk | 38570 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38571 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38574 | 2 | — | 0570-back-pause.js |
| backupValue | 38577 | 57 | — | 0570-back-pause.js |
| backupCheck | 38637 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38686 | 4 | — | 0570-back-pause.js |
| utf8Size | 38711 | 10 | — | 0570-back-pause.js |
| megabytes | 38721 | 1 | — | 0570-back-pause.js |
| groupedInt | 38722 | 1 | — | 0570-back-pause.js |
| backupOver | 38724 | 35 | — | 0570-back-pause.js |
| backupData | 38760 | 24 | — | 0570-back-pause.js |
| backupExport | 38784 | 31 | — | 0570-back-pause.js |
| backupSaved | 38816 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38830 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38848 | 13 | — | 0570-back-pause.js |
| backupArrived | 38862 | 7 | — | 0570-back-pause.js |
| backupSheet | 38870 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38900 | 1 | — | 0570-back-pause.js |
| defineEach | 38902 | 13 | — | 0570-back-pause.js |
| backupApply | 38915 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38966 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38967 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39000 | 3 | — | 0580-boot.js |
| activeSkin | 39003 | 1 | — | 0580-boot.js |
| skinFace | 39005 | 6 | — | 0580-boot.js |
| openSettingAt | 39012 | 8 | — | 0580-boot.js |
| openThemes | 39021 | 5 | — | 0580-boot.js |
| closeSkinTip | 39031 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39032 | 21 | skinTip | 0580-boot.js |
| tellBars | 39056 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39066 | 7 | — | 0580-boot.js |
| addKeyHint | 39074 | 4 | — | 0580-boot.js |
| syncKeyHints | 39078 | 6 | — | 0580-boot.js |
| fitKeyHints | 39086 | 13 | — | 0580-boot.js |
| applyTheme | 39100 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39131 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39156 | 19 | — | 0580-boot.js |
| chooseLanguage | 39178 | 5 | — | 0580-boot.js |
| langAutoLabel | 39184 | 5 | — | 0580-boot.js |
| langAutoNote | 39189 | 1 | — | 0580-boot.js |
| setLanguage | 39190 | 25 | — | 0580-boot.js |
| laterScript | 39243 | 21 | — | 0580-boot.js |
| holdTaps | 39265 | 8 | — | 0580-boot.js |
| boot | 39273 | 33 | — | 0580-boot.js |
| startupMark | 39311 | 8 | — | 0580-boot.js |
| startEngine | 39326 | 44 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39370 | 7 | — | 0580-boot.js |
