# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,432、ページの関数の一番上の関数 1,808、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24835 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33013 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32031 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26255 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5805 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33936 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24579 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27710 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29834 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14905 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36793 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18287 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26925 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23664 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9785 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20970 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35084 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22657 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21742 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18510 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12309 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23456 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31624 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28139 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19074 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34779 | 146 | tools | 0480-tools-1.js |
| revShells | 17766 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18030 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5101 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15609 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12479 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1918 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2913 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1739 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11527 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1925 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2418 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28320 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8900 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2880 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28433 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31903 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1922 | 57 | 2 | keepLine, releaseKept |
| histSel | 1899 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1927 | 8 | 2 | liveCell, liveCellOff |
| page | 2209 | 8 | 2 | setPage, settingsChanged |
| sugData | 13647 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1901 | 5 | 2 | memAdd, memOp |
| backupTip | 38992 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1899 | 4 | 2 | closeNews, showNews |
| fromBand | 1928 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5727 | 4 | 2 | commit, commitWork |
| stopping | 5727 | 4 | 2 | commit, commitWork |
| ansLater | 581 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39057 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1899 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1927 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1998 | 2 | 2 | autoFold, foldKeys |
| refitT | 894 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 978 | 1 | 2 | openSettings, saveSettings |
| livePending | 1926 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3643 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5727 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12968 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13647 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37686 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38300 | 1 | 2 | fileSaved, saveText |
| S | 943 | 81 | 1 | openSettings |
| NF | 1010 | 46 | 1 | applyNumFmt |
| commaMode | 1010 | 30 | 1 | applyNumFmt |
| engineReady | 3643 | 12 | 1 | startEngine |
| ansNos | 1757 | 10 | 1 | setAnsNos |
| PRO | 1297 | 6 | 1 | proChanged |
| dualKeys | 2418 | 6 | 1 | applyDualKeys |
| keysFolded | 2462 | 6 | 1 | foldKeys |
| rpnKeys | 2373 | 5 | 1 | buildKeypad |
| histTouching | 1941 | 4 | 1 | histTouchEnd |
| digitsSeen | 29250 | 4 | 1 | digitsMark |
| histReveal | 1931 | 3 | 1 | revealHistLine |
| pinch | 2058 | 3 | 1 | bindPinch |
| engineName | 37198 | 3 | 1 | startEngine |
| ansFromPage | 591 | 2 | 1 | setAnsFromPage |
| liveRes | 1926 | 2 | 1 | showPreview |
| progEl | 2590 | 2 | 1 | progBand |
| rpnEl | 2790 | 2 | 1 | rpnPaint |
| previewTimer | 3643 | 2 | 1 | exprChanged |
| busyTimer | 5727 | 2 | 1 | commitWork |
| flashTimer | 6098 | 2 | 1 | flashRecorded |
| iRad | 16020 | 2 | 1 | computeCurveSolid |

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
| textMax | 872 | 1 | — | 0040-settings.js |
| clampText | 873 | 1 | — | 0040-settings.js |
| textFactor | 874 | 1 | — | 0040-settings.js |
| textScale | 875 | 1 | — | 0040-settings.js |
| histScale | 876 | 1 | — | 0040-settings.js |
| wrapMode | 884 | 1 | — | 0040-settings.js |
| wrapChars | 885 | 1 | — | 0040-settings.js |
| applyWrap | 886 | 5 | — | 0040-settings.js |
| applyTextSize | 895 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 911 | 5 | refitT | 0040-settings.js |
| setTextFactor | 918 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 992 | 4 | — | 0050-number-format.js |
| localeFormat | 999 | 11 | — | 0050-number-format.js |
| groupLike | 1017 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1032 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1072 | 14 | — | 0050-number-format.js |
| isDigit | 1086 | 1 | — | 0050-number-format.js |
| ungroupDots | 1092 | 5 | — | 0050-number-format.js |
| unApart | 1100 | 1 | — | 0050-number-format.js |
| toInternal | 1101 | 12 | — | 0050-number-format.js |
| basedPoint | 1114 | 1 | — | 0050-number-format.js |
| toDisplay | 1119 | 1 | — | 0050-number-format.js |
| answerDisplay | 1121 | 1 | — | 0050-number-format.js |
| withSigns | 1122 | 7 | — | 0050-number-format.js |
| displayed | 1129 | 8 | — | 0050-number-format.js |
| mathSource | 1154 | 13 | — | 0050-number-format.js |
| commaMath | 1168 | 17 | — | 0050-number-format.js |
| decSign | 1186 | 1 | — | 0050-number-format.js |
| digitSpaces | 1198 | 27 | — | 0050-number-format.js |
| groupedRun | 1228 | 11 | — | 0050-number-format.js |
| barsProblem | 1242 | 5 | — | 0050-number-format.js |
| formatProblem | 1248 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1298 | 8 | — | 0060-pro.js |
| proOffered | 1306 | 1 | — | 0060-pro.js |
| hasPro | 1307 | 1 | — | 0060-pro.js |
| proGate | 1378 | 6 | — | 0060-pro.js |
| maxPrecision | 1384 | 1 | — | 0060-pro.js |
| try3dLeft | 1394 | 4 | — | 0060-pro.js |
| can3d | 1398 | 1 | — | 0060-pro.js |
| may3d | 1400 | 1 | — | 0060-pro.js |
| open3dOk | 1402 | 6 | — | 0060-pro.js |
| startTry3d | 1408 | 6 | — | 0060-pro.js |
| endTry3d | 1415 | 7 | — | 0060-pro.js |
| showTry3d | 1422 | 1 | — | 0060-pro.js |
| trycadLeft | 1427 | 1 | — | 0060-pro.js |
| trycadMark | 1431 | 1 | — | 0060-pro.js |
| trycadWasOn | 1432 | 1 | — | 0060-pro.js |
| cadOk | 1433 | 12 | — | 0060-pro.js |
| endTrycad | 1445 | 6 | — | 0060-pro.js |
| left3d | 1453 | 6 | — | 0060-pro.js |
| reviewApi | 1483 | 4 | — | 0060-pro.js |
| reviewRec | 1487 | 1 | — | 0060-pro.js |
| installTime | 1495 | 6 | — | 0060-pro.js |
| reviewWhy | 1502 | 22 | — | 0060-pro.js |
| reviewMoment | 1525 | 6 | — | 0060-pro.js |
| askReview | 1531 | 6 | — | 0060-pro.js |
| reviewNote | 1537 | 1 | — | 0060-pro.js |
| noteUse | 1543 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1548 | 9 | — | 0060-pro.js |
| reviewDone | 1558 | 7 | — | 0060-pro.js |
| decimalsOnly | 1572 | 1 | — | 0060-pro.js |
| withFraction | 1574 | 1 | — | 0060-pro.js |
| optsFor | 1575 | 4 | — | 0060-pro.js |
| addNotes | 1582 | 4 | — | 0060-pro.js |
| exactBeside | 1589 | 4 | — | 0060-pro.js |
| plainerForms | 1593 | 19 | — | 0060-pro.js |
| engineOpts | 1612 | 7 | — | 0060-pro.js |
| timeLimit | 1644 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1662 | 14 | — | 0070-history.js |
| histLineCheck | 1704 | 16 | — | 0070-history.js |
| validAnsNo | 1720 | 1 | — | 0070-history.js |
| histNoOf | 1738 | 1 | — | 0070-history.js |
| numberLines | 1741 | 6 | histNo | 0070-history.js |
| ansSkip | 1756 | 1 | — | 0070-history.js |
| setAnsNos | 1765 | 4 | ansNos | 0070-history.js |
| ansOf | 1771 | 13 | — | 0070-history.js |
| ansFollowHistory | 1786 | 9 | — | 0070-history.js |
| ansOfNow | 1796 | 7 | — | 0070-history.js |
| keepAsAns | 1805 | 15 | — | 0070-history.js |
| ansAgain | 1820 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1843 | 6 | — | 0070-history.js |
| ansNowAt | 1850 | 6 | — | 0070-history.js |
| toAsk | 1871 | 1 | — | 0070-history.js |
| askUses | 1872 | 16 | — | 0070-history.js |
| saveHistoryNow | 1889 | 1 | — | 0070-history.js |
| trimHistory | 1892 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1952 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1958 | 1 | — | 0080-elements-1.js |
| histUser | 1959 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1960 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1986 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2001 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2012 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2034 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2040 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2059 | 1 | — | 0080-elements-1.js |
| pinchApply | 2062 | 9 | — | 0080-elements-1.js |
| freezeLong | 2075 | 9 | — | 0080-elements-1.js |
| thawLong | 2084 | 1 | — | 0080-elements-1.js |
| bindPinch | 2085 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2195 | 1 | — | 0080-elements-1.js |
| makeKey | 2234 | 46 | — | 0080-elements-1.js |
| bindPress | 2283 | 25 | — | 0080-elements-1.js |
| openVarPop | 2311 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2323 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2329 | 1 | — | 0080-elements-1.js |
| symPage | 2333 | 23 | — | 0080-elements-1.js |
| symFields | 2357 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2374 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2420 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2443 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2444 | 12 | — | 0080-elements-1.js |
| foldKeys | 2463 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2479 | 35 | — | 0080-elements-1.js |
| setPage | 2514 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2527 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2540 | 9 | — | 0080-elements-1.js |
| progOn | 2560 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2561 | 4 | — | 0080-elements-1.js |
| progType | 2566 | 7 | — | 0080-elements-1.js |
| progInt | 2574 | 5 | — | 0080-elements-1.js |
| progParts | 2579 | 11 | — | 0080-elements-1.js |
| progBand | 2591 | 10 | progEl | 0080-elements-1.js |
| progSave | 2601 | 1 | — | 0080-elements-1.js |
| rpnClean | 2617 | 10 | — | 0080-elements-1.js |
| rpnItem | 2628 | 8 | — | 0080-elements-1.js |
| rpnLine | 2637 | 1 | — | 0080-elements-1.js |
| rpnFill | 2639 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2646 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2653 | 1 | — | 0080-elements-1.js |
| rpnSave | 2655 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2656 | 1 | — | 0080-elements-1.js |
| rpnKey | 2660 | 7 | — | 0080-elements-1.js |
| rpnArg | 2670 | 14 | — | 0080-elements-1.js |
| rpnWork | 2687 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2697 | 1 | — | 0080-elements-1.js |
| rpnTake | 2698 | 16 | — | 0080-elements-1.js |
| rpnOp | 2714 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2739 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2750 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2761 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2767 | 7 | — | 0080-elements-1.js |
| rpnShown | 2778 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2791 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2820 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2823 | 6 | — | 0080-elements-1.js |
| progRefresh | 2830 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2835 | 37 | — | 0080-elements-1.js |
| offerUndo | 2881 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2886 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2904 | 6 | — | 0080-elements-1.js |
| nfOpts | 2914 | 1 | — | 0080-elements-1.js |
| tgt | 2918 | 1 | — | 0080-elements-1.js |
| boxed | 2918 | 1 | — | 0080-elements-1.js |
| targetChanged | 2921 | 1 | — | 0080-elements-1.js |
| boxSelected | 2923 | 1 | — | 0080-elements-1.js |
| stepOver | 2925 | 1 | — | 0080-elements-1.js |
| insert | 2926 | 34 | — | 0080-elements-1.js |
| naturalKey | 2965 | 17 | — | 0080-elements-1.js |
| naturalMove | 2984 | 11 | — | 0080-elements-1.js |
| mlOn | 3003 | 1 | — | 0080-elements-1.js |
| mlSetup | 3014 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3045 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3047 | 1 | — | 0080-elements-1.js |
| mlFromField | 3051 | 22 | — | 0080-elements-1.js |
| mlPlain | 3073 | 5 | — | 0080-elements-1.js |
| mlChanged | 3080 | 9 | — | 0080-elements-1.js |
| mlText | 3089 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3090 | 2 | — | 0080-elements-1.js |
| mlWords | 3093 | 5 | — | 0080-elements-1.js |
| mlInsert | 3099 | 14 | — | 0080-elements-1.js |
| mlAction | 3114 | 8 | — | 0080-elements-1.js |
| action | 3122 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3212 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3331 | 14 | — | 0080-elements-1.js |
| autosize | 3345 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3367 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3374 | 15 | — | 0080-elements-1.js |
| revealX | 3389 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3412 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3447 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3448 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3484 | 1 | — | 0086-key-modes.js |
| kmParen | 3486 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3492 | 5 | — | 0086-key-modes.js |
| kmBuild | 3497 | 12 | — | 0086-key-modes.js |
| firstModes | 3510 | 5 | — | 0086-key-modes.js |
| kmTitle | 3515 | 1 | — | 0086-key-modes.js |
| kmChoose | 3516 | 5 | — | 0086-key-modes.js |
| kmSet | 3521 | 4 | — | 0086-key-modes.js |
| kmSync | 3526 | 23 | — | 0086-key-modes.js |
| kmLeave | 3550 | 1 | — | 0086-key-modes.js |
| focusExpr | 3551 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3565 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3584 | 9 | — | 0090-elements-2.js |
| givenExpr | 3600 | 33 | — | 0090-elements-2.js |
| normalizeField | 3633 | 7 | — | 0090-elements-2.js |
| noteField | 3650 | 9 | — | 0090-elements-2.js |
| stepField | 3659 | 13 | — | 0090-elements-2.js |
| syncTyping | 3674 | 1 | — | 0090-elements-2.js |
| exprChanged | 3675 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3696 | 1 | — | 0090-elements-2.js |
| asRead | 3697 | 1 | — | 0090-elements-2.js |
| treeProblem | 3699 | 23 | — | 0090-elements-2.js |
| isOpen | 3723 | 1 | — | 0090-elements-2.js |
| updateMathView | 3727 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3760 | 9 | — | 0090-elements-2.js |
| mathMarks | 3772 | 9 | — | 0090-elements-2.js |
| naturalSource | 3787 | 8 | — | 0090-elements-2.js |
| revealAt | 3795 | 10 | — | 0090-elements-2.js |
| revealIn | 3806 | 5 | — | 0090-elements-2.js |
| inputNotes | 3857 | 72 | — | 0090-elements-2.js |
| withNotes | 3931 | 10 | — | 0090-elements-2.js |
| previewFor | 3943 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3968 | 9 | — | 0090-elements-2.js |
| previewRefs | 3980 | 9 | — | 0090-elements-2.js |
| stopPreview | 3991 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3992 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4031 | 17 | — | 0090-elements-2.js |
| resultOf | 4050 | 1 | — | 0090-elements-2.js |
| shownText | 4051 | 6 | — | 0090-elements-2.js |
| displayResult | 4057 | 7 | — | 0090-elements-2.js |
| typedAgain | 4068 | 5 | — | 0090-elements-2.js |
| copyResultText | 4073 | 5 | — | 0090-elements-2.js |
| latexOf | 4081 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4115 | 20 | — | 0090-elements-2.js |
| ungroupText | 4137 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4143 | 4 | — | 0090-elements-2.js |
| resultText | 4147 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4158 | 40 | — | 0090-elements-2.js |
| supText | 4211 | 1 | — | 0090-elements-2.js |
| topApprox | 4213 | 13 | — | 0090-elements-2.js |
| answerWords | 4229 | 6 | — | 0090-elements-2.js |
| resultLines | 4236 | 7 | — | 0090-elements-2.js |
| hasUnits | 4244 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4252 | 7 | — | 0090-elements-2.js |
| numberNodes | 4262 | 41 | — | 0090-elements-2.js |
| plainInto | 4304 | 14 | — | 0090-elements-2.js |
| groupText | 4324 | 14 | — | 0090-elements-2.js |
| mathWords | 4342 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4406 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4437 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4474 | 7 | — | 0090-elements-2.js |
| showResult | 4481 | 20 | — | 0090-elements-2.js |
| showReply | 4501 | 1 | — | 0090-elements-2.js |
| fitLines | 4504 | 34 | — | 0090-elements-2.js |
| isMathWord | 4541 | 1 | — | 0090-elements-2.js |
| mathResult | 4544 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4758 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4759 | 6 | — | 0090-elements-2.js |
| argName | 4845 | 8 | — | 0090-elements-2.js |
| argNames | 4853 | 1 | — | 0090-elements-2.js |
| kindText | 4854 | 7 | — | 0090-elements-2.js |
| localMessage | 4863 | 16 | — | 0090-elements-2.js |
| sayable | 4887 | 1 | — | 0090-elements-2.js |
| POLE | 4888 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4889 | 1 | — | 0090-elements-2.js |
| typedCall | 4891 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4895 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4906 | 1 | — | 0100-giac-1.js |
| casKind | 4910 | 4 | — | 0100-giac-1.js |
| lateReply | 4914 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4916 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4929 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4930 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4940 | 7 | — | 0100-giac-1.js |
| casHint | 4948 | 13 | — | 0100-giac-1.js |
| casLoad | 4964 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4968 | 9 | — | 0100-giac-1.js |
| casFailText | 4979 | 1 | — | 0100-giac-1.js |
| casPlain | 4986 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4987 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4992 | 6 | — | 0100-giac-1.js |
| casChecks | 5001 | 1 | — | 0100-giac-1.js |
| casSame | 5002 | 1 | — | 0100-giac-1.js |
| casClose | 5002 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5003 | 1 | — | 0100-giac-1.js |
| casCheck | 5003 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5010 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5040 | 21 | — | 0100-giac-1.js |
| casAngled | 5066 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5072 | 16 | — | 0100-giac-1.js |
| casSigned | 5091 | 9 | — | 0100-giac-1.js |
| casTry | 5101 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5249 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5272 | 65 | — | 0100-giac-1.js |
| whyNone | 5338 | 6 | — | 0100-giac-1.js |
| topArgs | 5345 | 10 | — | 0100-giac-1.js |
| orderNote | 5357 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5360 | 1 | — | 0100-giac-1.js |
| engineForm | 5361 | 1 | — | 0100-giac-1.js |
| exactAgain | 5372 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5383 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5421 | 15 | — | 0100-giac-1.js |
| quantityName | 5436 | 1 | — | 0100-giac-1.js |
| dimText | 5438 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5450 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5460 | 11 | — | 0100-giac-1.js |
| targetOf | 5472 | 19 | — | 0100-giac-1.js |
| dimSum | 5492 | 1 | — | 0100-giac-1.js |
| powersOf | 5493 | 1 | — | 0100-giac-1.js |
| sourceOf | 5495 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5514 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5515 | 1 | — | 0100-giac-1.js |
| otherKind | 5516 | 1 | — | 0100-giac-1.js |
| nearKind | 5519 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5577 | 25 | — | 0100-giac-1.js |
| showPreview | 5610 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5622 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5623 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5624 | 39 | — | 0100-giac-1.js |
| inchHint | 5666 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5680 | 1 | — | 0100-giac-1.js |
| symbolNote | 5683 | 21 | — | 0100-giac-1.js |
| inNote | 5705 | 4 | — | 0100-giac-1.js |
| inchNote | 5709 | 10 | — | 0100-giac-1.js |
| cutMessage | 5720 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5742 | 1 | — | 0100-giac-1.js |
| fieldStep | 5743 | 1 | — | 0100-giac-1.js |
| later | 5744 | 1 | — | 0100-giac-1.js |
| waits | 5745 | 1 | — | 0100-giac-1.js |
| commit | 5766 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5785 | 5 | — | 0100-giac-1.js |
| unanswered | 5792 | 7 | — | 0100-giac-1.js |
| exactCame | 5802 | 3 | — | 0100-giac-1.js |
| commitWork | 5805 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6090 | 1 | — | 0100-giac-1.js |
| keptStale | 6091 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6095 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6099 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6109 | 12 | — | 0100-giac-1.js |
| keepLine | 6121 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6162 | 20 | — | 0100-giac-1.js |
| releaseKept | 6184 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6216 | 1 | — | 0100-giac-1.js |
| keptCut | 6223 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6274 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6299 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6332 | 16 | — | 0100-giac-1.js |
| definitionKept | 6350 | 23 | — | 0100-giac-1.js |
| definitionMade | 6373 | 11 | — | 0100-giac-1.js |
| setInput | 6384 | 12 | — | 0100-giac-1.js |
| hasAns | 6402 | 1 | — | 0110-giac-2.js |
| ansResolved | 6403 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6424 | 7 | — | 0110-giac-2.js |
| announce | 6456 | 7 | — | 0110-giac-2.js |
| formBoxes | 6489 | 1 | — | 0110-giac-2.js |
| cfRow | 6491 | 1 | — | 0110-giac-2.js |
| cfCol | 6492 | 1 | — | 0110-giac-2.js |
| cfOp | 6493 | 1 | — | 0110-giac-2.js |
| cfBig | 6494 | 1 | — | 0110-giac-2.js |
| cfT | 6495 | 1 | — | 0110-giac-2.js |
| cfLbl | 6496 | 1 | — | 0110-giac-2.js |
| textWidth | 6596 | 1 | — | 0110-giac-2.js |
| cfTeX | 6598 | 1 | — | 0110-giac-2.js |
| renderTeX | 6599 | 4 | — | 0110-giac-2.js |
| scanBox | 6607 | 11 | — | 0110-giac-2.js |
| boxText | 6619 | 5 | — | 0110-giac-2.js |
| asUnknown | 6627 | 5 | — | 0110-giac-2.js |
| formUnknown | 6635 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6637 | 9 | — | 0110-giac-2.js |
| formVar | 6647 | 5 | — | 0110-giac-2.js |
| formValue | 6652 | 10 | — | 0110-giac-2.js |
| eqNames | 6663 | 4 | — | 0110-giac-2.js |
| countEq | 6667 | 1 | — | 0110-giac-2.js |
| formProblems | 6669 | 36 | — | 0110-giac-2.js |
| formMissing | 6706 | 9 | — | 0110-giac-2.js |
| openForm | 6716 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6839 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6901 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6925 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6975 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6979 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7014 | 7 | — | 0110-giac-2.js |
| showCellPos | 7021 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7026 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7055 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7065 | 1 | — | 0110-giac-2.js |
| buildEquations | 7066 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7100 | 2 | — | 0110-giac-2.js |
| removeEquation | 7102 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7113 | 6 | — | 0110-giac-2.js |
| eqSide | 7120 | 5 | — | 0110-giac-2.js |
| solveExpr | 7125 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7139 | 4 | — | 0110-giac-2.js |
| closeForm | 7143 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7155 | 4 | — | 0110-giac-2.js |
| focusBox | 7162 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7171 | 11 | — | 0110-giac-2.js |
| formEnter | 7185 | 17 | — | 0110-giac-2.js |
| formChanged | 7202 | 68 | — | 0110-giac-2.js |
| revealResult | 7274 | 14 | — | 0110-giac-2.js |
| formInsert | 7289 | 17 | — | 0110-giac-2.js |
| formCalculate | 7306 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7339 | 8 | — | 0110-giac-2.js |
| formRestore | 7347 | 8 | — | 0110-giac-2.js |
| formRemember | 7356 | 19 | — | 0110-giac-2.js |
| keepDraft | 7378 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7383 | 5 | — | 0110-giac-2.js |
| formStep | 7389 | 14 | — | 0110-giac-2.js |
| formClear | 7403 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7414 | 23 | — | 0110-giac-2.js |
| matrixCells | 7438 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7448 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7461 | 8 | — | 0110-giac-2.js |
| tableIn | 7478 | 18 | — | 0110-giac-2.js |
| splitRow | 7496 | 1 | — | 0110-giac-2.js |
| pasteValue | 7512 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7520 | 10 | — | 0110-giac-2.js |
| pastedValues | 7531 | 7 | — | 0110-giac-2.js |
| pastedCells | 7539 | 8 | — | 0110-giac-2.js |
| pasteText | 7549 | 6 | — | 0110-giac-2.js |
| clipApi | 7558 | 1 | — | 0110-giac-2.js |
| clipShow | 7561 | 4 | — | 0110-giac-2.js |
| clipLook | 7565 | 8 | — | 0110-giac-2.js |
| clipPaste | 7573 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7586 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7655 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7664 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7693 | 27 | — | 0110-giac-2.js |
| parseBlock | 7721 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7735 | 21 | — | 0110-giac-2.js |
| formPaste | 7756 | 28 | — | 0110-giac-2.js |
| splitTop | 7786 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7797 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7840 | 9 | — | 0110-giac-2.js |
| hasX | 7855 | 1 | — | 0110-giac-2.js |
| r6 | 7856 | 1 | — | 0110-giac-2.js |
| eqVars | 7857 | 4 | — | 0110-giac-2.js |
| formGraphable | 7861 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7881 | 12 | — | 0110-giac-2.js |
| around | 7893 | 1 | — | 0110-giac-2.js |
| pairText | 7895 | 1 | — | 0110-giac-2.js |
| formGraph | 7896 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7980 | 11 | — | 0120-giac-3.js |
| plotSystem | 7992 | 15 | — | 0120-giac-3.js |
| matrixRows | 8018 | 15 | — | 0120-giac-3.js |
| graphRoute | 8033 | 39 | — | 0120-giac-3.js |
| graphOf | 8072 | 23 | — | 0120-giac-3.js |
| graphLabel | 8096 | 2 | — | 0120-giac-3.js |
| plottable | 8103 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8112 | 1 | — | 0120-giac-3.js |
| beforeClose | 8114 | 4 | — | 0120-giac-3.js |
| selectBox | 8120 | 17 | — | 0120-giac-3.js |
| firstPart | 8139 | 1 | — | 0120-giac-3.js |
| referenceParts | 8153 | 1 | — | 0120-giac-3.js |
| referenceText | 8154 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8155 | 1 | — | 0120-giac-3.js |
| lineRefs | 8157 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8158 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8185 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8207 | 1 | — | 0120-giac-3.js |
| asValue | 8210 | 1 | — | 0120-giac-3.js |
| refsPut | 8212 | 23 | — | 0120-giac-3.js |
| putAns | 8241 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8252 | 1 | — | 0120-giac-3.js |
| isOwnName | 8263 | 1 | — | 0120-giac-3.js |
| ansApart | 8264 | 1 | — | 0120-giac-3.js |
| ansFixed | 8265 | 12 | — | 0120-giac-3.js |
| ansNot | 8277 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8291 | 1 | — | 0120-giac-3.js |
| hasConstant | 8324 | 4 | — | 0120-giac-3.js |
| rowValue | 8329 | 9 | — | 0120-giac-3.js |
| wrapValue | 8343 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8346 | 7 | — | 0120-giac-3.js |
| roundHowText | 8354 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8360 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8366 | 1 | — | 0120-giac-3.js |
| sureZeros | 8371 | 6 | — | 0120-giac-3.js |
| endsOf | 8378 | 4 | — | 0120-giac-3.js |
| farFrom | 8383 | 8 | — | 0120-giac-3.js |
| halfUlp | 8392 | 1 | — | 0120-giac-3.js |
| keptValue | 8400 | 11 | — | 0120-giac-3.js |
| applyUnc | 8413 | 1 | — | 0120-giac-3.js |
| settlePM | 8418 | 1 | — | 0120-giac-3.js |
| settleUnc | 8423 | 24 | — | 0120-giac-3.js |
| pmRight | 8464 | 1 | — | 0120-giac-3.js |
| lossKind | 8465 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8480 | 1 | — | 0120-giac-3.js |
| lossFound | 8484 | 18 | — | 0120-giac-3.js |
| settleLoss | 8504 | 35 | — | 0120-giac-3.js |
| lossPreview | 8541 | 6 | — | 0120-giac-3.js |
| decParts | 8549 | 1 | — | 0120-giac-3.js |
| sigDigits | 8551 | 1 | — | 0120-giac-3.js |
| roundSig | 8553 | 1 | — | 0120-giac-3.js |
| decAgree | 8555 | 1 | — | 0120-giac-3.js |
| curPrecision | 8557 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8561 | 1 | — | 0120-giac-3.js |
| ansBack | 8577 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8595 | 1 | — | 0120-giac-3.js |
| bigGet | 8601 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8604 | 1 | — | 0120-giac-3.js |
| bigTried | 8605 | 1 | — | 0120-giac-3.js |
| hpGet | 8606 | 1 | — | 0120-giac-3.js |
| selUnc | 8610 | 5 | — | 0120-giac-3.js |
| lineUsable | 8616 | 1 | — | 0120-giac-3.js |
| refApprox | 8618 | 7 | — | 0120-giac-3.js |
| refineRefs | 8629 | 36 | — | 0120-giac-3.js |
| askExact | 8675 | 8 | — | 0120-giac-3.js |
| askValue | 8683 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8699 | 23 | — | 0120-giac-3.js |
| knowSure | 8724 | 26 | — | 0120-giac-3.js |
| sureRefs | 8751 | 6 | — | 0120-giac-3.js |
| lineAgain | 8762 | 1 | — | 0120-giac-3.js |
| ungrouped | 8763 | 1 | — | 0120-giac-3.js |
| bigExact | 8764 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8805 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8817 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8823 | 4 | — | 0120-giac-3.js |
| insertResult | 8828 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8867 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8876 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8878 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8884 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8885 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8893 | 1 | — | 0120-giac-3.js |
| renderHistory | 8901 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8940 | 4 | — | 0120-giac-3.js |
| drawOlder | 8944 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8959 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8963 | 12 | — | 0120-giac-3.js |
| historyItem | 8976 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9039 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9065 | 16 | — | 0120-giac-3.js |
| oneItems | 9088 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9089 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9090 | 11 | — | 0120-giac-3.js |
| oneLines | 9101 | 14 | — | 0120-giac-3.js |
| edgeFade | 9117 | 6 | — | 0120-giac-3.js |
| fadeSel | 9127 | 1 | — | 0120-giac-3.js |
| fadesIn | 9128 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9141 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9153 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9184 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9236 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9237 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9245 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9280 | 1 | — | 0120-giac-3.js |
| historyMenu | 9281 | 93 | — | 0120-giac-3.js |
| functionOfX | 9377 | 8 | — | 0120-giac-3.js |
| outerParens | 9386 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9405 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9464 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9474 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9484 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9497 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9502 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9514 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9516 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9529 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9532 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9552 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9558 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9559 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9566 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9596 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9597 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9601 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9619 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9737 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9785 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9976 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10038 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10073 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10094 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11208 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11222 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11225 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11231 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11232 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11249 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11253 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11254 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11266 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11276 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11338 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11378 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11511 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11553 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11560 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11561 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11573 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11574 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11575 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11576 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11582 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11608 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11622 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11629 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11645 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11714 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11756 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11765 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11774 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11783 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11793 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11809 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11817 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11823 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11839 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11844 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11856 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11857 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11859 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11862 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11868 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11881 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11882 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11884 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11891 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11912 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11923 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11934 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11955 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11965 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11975 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11982 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11990 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11991 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12040 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12044 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12054 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12103 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12121 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12122 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12123 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12124 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12127 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12132 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12139 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12142 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12155 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12157 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12168 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12176 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12204 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12206 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12220 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12236 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12270 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12284 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12291 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12292 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12304 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12309 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12471 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12481 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12499 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12508 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12529 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12535 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12556 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12562 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12572 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12587 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12619 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12624 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12663 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12693 | 4 | — | 0150-a-line-of-the.js |
| layers | 12697 | 17 | — | 0150-a-line-of-the.js |
| panel | 12716 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12761 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12836 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12844 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12861 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12912 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12942 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12969 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12974 | 14 | — | 0160-examples.js |
| runStarter | 12988 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12998 | 1 | — | 0160-examples.js |
| useExample | 13140 | 4 | — | 0160-examples.js |
| openExamples | 13144 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13180 | 8 | — | 0170-catalogs.js |
| readCatalog | 13195 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13261 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13269 | 7 | — | 0170-catalogs.js |
| catName | 13317 | 1 | — | 0170-catalogs.js |
| openCatalog | 13487 | 67 | — | 0170-catalogs.js |
| localName | 13559 | 8 | — | 0170-catalogs.js |
| catalogRow | 13567 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13607 | 6 | — | 0170-catalogs.js |
| argSep | 13615 | 1 | — | 0170-catalogs.js |
| syntaxText | 13616 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13627 | 4 | — | 0170-catalogs.js |
| useItem | 13631 | 5 | — | 0170-catalogs.js |
| unitText | 13674 | 5 | — | 0170-catalogs.js |
| loadSugData | 13679 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13686 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13714 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13730 | 15 | — | 0170-catalogs.js |
| unitsIn | 13747 | 14 | — | 0170-catalogs.js |
| unitNote | 13761 | 1 | — | 0170-catalogs.js |
| conversionChips | 13799 | 13 | — | 0170-catalogs.js |
| nameChips | 13814 | 40 | — | 0170-catalogs.js |
| unitCategory | 13855 | 4 | — | 0170-catalogs.js |
| showSuggest | 13859 | 11 | — | 0170-catalogs.js |
| applySuggest | 13871 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13898 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13940 | 62 | — | 0170-catalogs.js |
| argContext | 14008 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14026 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14063 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14095 | 1 | — | 0180-plot.js |
| topParts | 14097 | 12 | — | 0180-plot.js |
| topEquals | 14110 | 9 | — | 0180-plot.js |
| polarText | 14120 | 1 | — | 0180-plot.js |
| lineItems | 14122 | 28 | — | 0180-plot.js |
| equal2dKey | 14154 | 1 | — | 0180-plot.js |
| equal2dFor | 14155 | 9 | — | 0180-plot.js |
| plotItems | 14164 | 7 | — | 0180-plot.js |
| itemDefines | 14174 | 1 | — | 0180-plot.js |
| boxKind | 14189 | 1 | — | 0180-plot.js |
| tRange | 14191 | 1 | — | 0180-plot.js |
| sampleCurve | 14193 | 28 | — | 0180-plot.js |
| marchCells | 14223 | 48 | — | 0180-plot.js |
| gridAxis | 14271 | 1 | — | 0180-plot.js |
| computeImplicit | 14273 | 50 | — | 0180-plot.js |
| implicitWindow | 14324 | 8 | — | 0180-plot.js |
| shownExpr | 14335 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14347 | 1 | — | 0190-sliders.js |
| fkLetters | 14350 | 4 | — | 0190-sliders.js |
| sliderLetters | 14354 | 10 | — | 0190-sliders.js |
| withSliders | 14365 | 4 | — | 0190-sliders.js |
| sliderOf | 14372 | 9 | — | 0190-sliders.js |
| sliderSet | 14381 | 5 | — | 0190-sliders.js |
| sliderValues | 14386 | 5 | — | 0190-sliders.js |
| sliderShown | 14391 | 1 | — | 0190-sliders.js |
| sliderBox | 14394 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14522 | 22 | — | 0190-sliders.js |
| sliderGif | 14546 | 39 | — | 0190-sliders.js |
| frameWithBand | 14586 | 12 | — | 0190-sliders.js |
| closedCurve | 14600 | 6 | — | 0190-sliders.js |
| selfCrossings | 14612 | 35 | — | 0190-sliders.js |
| crossesItself | 14647 | 40 | — | 0190-sliders.js |
| polarCover | 14696 | 42 | — | 0190-sliders.js |
| overlapShare | 14738 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14778 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14809 | 1 | — | 0190-sliders.js |
| curveValue | 14810 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14831 | 23 | — | 0190-sliders.js |
| computeCurves | 14854 | 12 | — | 0190-sliders.js |
| curvesBox | 14867 | 8 | — | 0190-sliders.js |
| drawCurves | 14875 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14895 | 10 | — | 0190-sliders.js |
| openPlot | 14905 | 213 | — | 0190-sliders.js |
| openPlotWith | 15126 | 30 | — | 0190-sliders.js |
| askEngine | 15161 | 4 | — | 0190-sliders.js |
| askNumber | 15170 | 4 | — | 0190-sliders.js |
| askText | 15176 | 1 | — | 0190-sliders.js |
| withoutC | 15180 | 8 | — | 0190-sliders.js |
| applyPending | 15189 | 45 | — | 0190-sliders.js |
| compute | 15234 | 98 | — | 0190-sliders.js |
| autoView | 15332 | 50 | — | 0190-sliders.js |
| ctlRoom | 15383 | 4 | — | 0190-sliders.js |
| withoutRoom | 15388 | 5 | — | 0190-sliders.js |
| gifRoom | 15394 | 5 | — | 0190-sliders.js |
| niceStep | 15399 | 6 | — | 0190-sliders.js |
| fmt | 15406 | 7 | — | 0190-sliders.js |
| gridValues | 15415 | 8 | — | 0190-sliders.js |
| viewOk | 15424 | 4 | — | 0190-sliders.js |
| draw | 15428 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15539 | 27 | — | 0190-sliders.js |
| shortValue | 15568 | 10 | — | 0190-sliders.js |
| zoom | 15578 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15609 | 134 | — | 0190-sliders.js |
| showPoint | 15743 | 22 | — | 0190-sliders.js |
| setItems | 15766 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15798 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15846 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15847 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15852 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15868 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15872 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15873 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15888 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15917 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15931 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15956 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16018 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16023 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16024 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16026 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16030 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16042 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16056 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16062 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16071 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16097 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16115 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16139 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16151 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16160 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16163 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16165 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16173 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16193 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16216 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16224 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16226 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16240 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16266 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16268 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16274 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16296 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16298 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16318 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16341 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16347 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16354 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16376 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16407 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16413 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16423 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16455 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16475 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16477 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16487 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16505 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16513 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16520 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16537 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16549 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16562 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16564 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16569 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16575 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16576 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16578 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16579 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16586 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16596 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16604 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16656 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16677 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16682 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16690 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16705 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16737 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16806 | 65 | — | 0230-area.js |
| syncAreaBox | 16872 | 8 | — | 0230-area.js |
| setAreaOpen | 16882 | 11 | — | 0230-area.js |
| revToggled | 16895 | 11 | — | 0230-area.js |
| revFailed | 16914 | 6 | — | 0230-area.js |
| revLit | 16920 | 1 | — | 0230-area.js |
| revTo3d | 16921 | 25 | — | 0230-area.js |
| revHint | 16948 | 13 | — | 0230-area.js |
| revReady | 16963 | 7 | — | 0230-area.js |
| buildShapes | 16974 | 27 | — | 0230-area.js |
| buildShapes2d | 17001 | 1 | — | 0230-area.js |
| drawShape2d | 17004 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17016 | 23 | — | 0230-area.js |
| areaG | 17039 | 1 | — | 0230-area.js |
| areaTyped | 17043 | 1 | — | 0230-area.js |
| areaPairChanged | 17044 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17116 | 16 | — | 0230-area.js |
| findCrossings | 17136 | 44 | — | 0230-area.js |
| crossingsOver | 17183 | 12 | — | 0230-area.js |
| short | 17196 | 1 | — | 0230-area.js |
| splitRoots | 17198 | 8 | — | 0230-area.js |
| computeArea | 17209 | 12 | — | 0230-area.js |
| areaNotDrawn | 17222 | 10 | — | 0230-area.js |
| areaKey | 17233 | 4 | — | 0230-area.js |
| showAreaMode | 17237 | 7 | — | 0230-area.js |
| setAreaMode | 17244 | 11 | — | 0230-area.js |
| revealArea | 17256 | 9 | — | 0230-area.js |
| computeAreaOnly | 17266 | 95 | — | 0230-area.js |
| seriesY | 17363 | 11 | — | 0230-area.js |
| drawArea | 17374 | 88 | — | 0230-area.js |
| fmtK | 17463 | 5 | — | 0230-area.js |
| revState | 17469 | 4 | — | 0230-area.js |
| revUndoable | 17473 | 12 | — | 0230-area.js |
| revRestore | 17485 | 7 | — | 0230-area.js |
| revOpen | 17493 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17512 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17513 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17515 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17520 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17532 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17535 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17548 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17563 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17612 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17619 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17626 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17637 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17660 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17681 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17695 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17705 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17709 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17764 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17766 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17912 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17939 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18030 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18176 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18208 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18221 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18237 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18238 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18240 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18252 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18265 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18272 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18276 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18287 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18493 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18510 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18676 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18694 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18697 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18721 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18741 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18748 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18773 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18786 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18852 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18965 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19000 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19013 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19043 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19065 | 1 | — | 0260-volume.js |
| shapeTo3d | 19067 | 7 | — | 0260-volume.js |
| buildVolume3d | 19074 | 146 | — | 0260-volume.js |
| volumeAuto | 19222 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19234 | 7 | — | 0260-volume.js |
| drawSphere | 19243 | 26 | — | 0260-volume.js |
| clearVolume | 19270 | 8 | — | 0260-volume.js |
| setVolumeShade | 19280 | 15 | — | 0260-volume.js |
| solidNow | 19303 | 7 | — | 0260-volume.js |
| showSolidValues | 19310 | 17 | — | 0260-volume.js |
| solidRefresh | 19328 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19333 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19340 | 30 | — | 0260-volume.js |
| volumeSetup | 19371 | 10 | — | 0260-volume.js |
| realRegion | 19391 | 10 | — | 0260-volume.js |
| findRealRegion | 19401 | 58 | — | 0260-volume.js |
| signChanges | 19460 | 9 | — | 0260-volume.js |
| polar | 19469 | 1 | — | 0260-volume.js |
| regionExpr | 19472 | 6 | — | 0260-volume.js |
| regionNumeric | 19480 | 10 | — | 0260-volume.js |
| regionDigits | 19491 | 1 | — | 0260-volume.js |
| regionExact | 19497 | 1 | — | 0260-volume.js |
| regionIntegral | 19500 | 8 | — | 0260-volume.js |
| aboutValue | 19509 | 1 | — | 0260-volume.js |
| computeVolume | 19512 | 32 | — | 0260-volume.js |
| encOffer | 19547 | 9 | — | 0260-volume.js |
| computeSurface | 19558 | 71 | — | 0260-volume.js |
| encD | 19652 | 1 | — | 0260-volume.js |
| encGrid | 19654 | 5 | — | 0260-volume.js |
| encParts | 19660 | 22 | — | 0260-volume.js |
| encEdge | 19684 | 14 | — | 0260-volume.js |
| nearSimples | 19699 | 12 | — | 0260-volume.js |
| nearSimple | 19711 | 1 | — | 0260-volume.js |
| shiftSq | 19713 | 1 | — | 0260-volume.js |
| encValues | 19715 | 1 | — | 0260-volume.js |
| encRound | 19717 | 39 | — | 0260-volume.js |
| encRect | 19758 | 33 | — | 0260-volume.js |
| encSum | 19793 | 28 | — | 0260-volume.js |
| encNumeric | 19823 | 6 | — | 0260-volume.js |
| encText | 19830 | 12 | — | 0260-volume.js |
| encExpr | 19844 | 13 | — | 0260-volume.js |
| encIntegral | 19859 | 20 | — | 0260-volume.js |
| encRegion | 19882 | 34 | — | 0260-volume.js |
| computeEnclosed | 19917 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20007 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20008 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20021 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20033 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20054 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20056 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20156 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20229 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20246 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20246 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20248 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20256 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20271 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20279 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20285 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20320 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20330 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20342 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20426 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20432 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20441 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20520 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20522 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20531 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20556 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20587 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20653 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20673 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20686 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20697 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20698 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20704 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20762 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20763 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20763 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20764 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20765 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20766 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20767 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20804 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20818 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20819 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20825 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20849 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20858 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20893 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20900 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20903 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20910 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20928 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20935 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20963 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20969 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20970 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21160 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21173 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21223 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21231 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21247 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21281 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21299 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21300 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21307 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21313 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21325 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21330 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21345 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21364 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21385 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21435 | 10 | — | 0290-3d-plot-1.js |
| labText | 21446 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21449 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21450 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21461 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21476 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21481 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21500 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21515 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21544 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21546 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21548 | 1 | — | 0290-3d-plot-1.js |
| digits | 21550 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21560 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21564 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21571 | 29 | — | 0290-3d-plot-1.js |
| digText | 21601 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21610 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21612 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21614 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21618 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21630 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21710 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21719 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21735 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21742 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21915 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21942 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21971 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21992 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22004 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22017 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22030 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22088 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22091 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22120 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22198 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22229 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22270 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22315 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22322 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22328 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22337 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22342 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22348 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22349 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22350 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22354 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22355 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22356 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22364 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22416 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22440 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22497 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22527 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22560 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22584 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22591 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22650 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22657 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22868 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22887 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22930 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22933 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22934 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22936 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22940 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22946 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23061 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23110 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23130 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23265 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23278 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23335 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23456 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23621 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23664 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23865 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23886 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23888 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23899 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23918 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23949 | 1 | — | 0310-3d-plot-3.js |
| pp | 23951 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23954 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23961 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23971 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23978 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24016 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24056 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24064 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24071 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24101 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24103 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24110 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24127 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24141 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24216 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24331 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24401 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24430 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24483 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24508 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24567 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24579 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24831 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24835 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25622 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25635 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25656 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25687 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25907 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25908 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25910 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25919 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25920 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25922 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25925 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25926 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25932 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25943 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25944 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25957 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25990 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26004 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26024 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26047 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26071 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26091 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26108 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26113 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26119 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26133 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26134 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26151 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26177 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26191 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26215 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26228 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26255 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26799 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26805 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26809 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26810 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26811 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26817 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26836 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26894 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26898 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26904 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26912 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26925 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27130 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27187 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27190 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27193 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27194 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27195 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27221 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27228 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27240 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27249 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27269 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27292 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27298 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27302 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27321 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27359 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27403 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27437 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27439 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27440 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27446 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27448 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27460 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27473 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27485 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27496 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27515 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27528 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27550 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27557 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27569 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27574 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27619 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27647 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27662 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27710 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27958 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27983 | 14 | — | 0380-user-definitions.js |
| noteNames | 27998 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28017 | 8 | — | 0380-user-definitions.js |
| noArgument | 28026 | 1 | — | 0380-user-definitions.js |
| savedForm | 28028 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28033 | 30 | — | 0380-user-definitions.js |
| renameDef | 28067 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28078 | 5 | — | 0380-user-definitions.js |
| defsNow | 28116 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28122 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28138 | 1 | — | 0380-user-definitions.js |
| openDefs | 28139 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28294 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28302 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28321 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28349 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28359 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28360 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28369 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28380 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28390 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28434 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28455 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28467 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28480 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28493 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28494 | 28 | — | 0400-history-search-selection.js |
| selKey | 28527 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28528 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28552 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28577 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28585 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28614 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28621 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28635 | 15 | — | 0400-history-search-selection.js |
| selMore | 28650 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28723 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28728 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28740 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28741 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28757 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28766 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28796 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28810 | 7 | — | 0410-memory-keys.js |
| showMemory | 28817 | 11 | — | 0410-memory-keys.js |
| memOp | 28834 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28853 | 1 | — | 0410-memory-keys.js |
| memRecall | 28862 | 3 | — | 0410-memory-keys.js |
| memAdd | 28867 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28937 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28951 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28968 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28973 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28990 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29000 | 5 | — | 0420-what-is-new.js |
| CARDS | 29007 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29015 | 5 | — | 0420-what-is-new.js |
| closeNews | 29022 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29023 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29067 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29090 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29091 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29094 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29105 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29107 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29135 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29141 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29149 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29154 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29163 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29213 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29215 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29231 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29241 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29251 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29259 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29261 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29282 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29304 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29322 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29331 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29348 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29351 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29357 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29366 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29376 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29387 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29412 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29416 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29423 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29444 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29445 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29459 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29465 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29471 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29486 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29590 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29597 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29625 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29631 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29640 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29647 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29654 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29660 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29665 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29670 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29671 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29672 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29681 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29686 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29697 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29704 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29728 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29731 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29748 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29779 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29789 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29794 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29797 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29800 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29804 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29815 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29834 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30056 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30073 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30075 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30083 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30087 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30094 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30103 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30110 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30117 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30140 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30141 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30145 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30157 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30171 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30233 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30266 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30353 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30366 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30403 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30405 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30407 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30410 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30417 | 1 | — | 0440-everyday-calculations.js |
| grown | 30420 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30422 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30501 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30503 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30542 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30549 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30551 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30552 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30554 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30554 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30556 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30558 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30561 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30565 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30565 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30567 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30568 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30569 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30571 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30573 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30586 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30590 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30591 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30595 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30654 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30664 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30674 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30772 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30846 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30895 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30972 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31016 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31026 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31086 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31093 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31095 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31115 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31116 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31117 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31119 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31122 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31123 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31169 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31184 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31188 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31194 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31200 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31247 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31263 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31265 | 5 | — | 0460-statistics-1.js |
| statNum | 31271 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31286 | 5 | — | 0460-statistics-1.js |
| statVal | 31295 | 4 | — | 0460-statistics-1.js |
| statPlain | 31307 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31318 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31330 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31342 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31355 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31362 | 4 | — | 0460-statistics-1.js |
| statMedian | 31372 | 1 | — | 0460-statistics-1.js |
| statSum | 31376 | 5 | — | 0460-statistics-1.js |
| statOne | 31382 | 17 | — | 0460-statistics-1.js |
| allSame | 31402 | 1 | — | 0460-statistics-1.js |
| statLine | 31405 | 17 | — | 0460-statistics-1.js |
| statR2 | 31424 | 10 | — | 0460-statistics-1.js |
| statModels | 31435 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31552 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31566 | 1 | — | 0460-statistics-1.js |
| notePut | 31567 | 1 | — | 0460-statistics-1.js |
| noteSum | 31568 | 1 | — | 0460-statistics-1.js |
| cellPut | 31571 | 1 | — | 0460-statistics-1.js |
| cellSum | 31572 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31573 | 21 | — | 0460-statistics-1.js |
| slipKey | 31622 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31624 | 155 | — | 0460-statistics-1.js |
| importDecode | 31796 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31814 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31835 | 7 | — | 0460-statistics-1.js |
| importParse | 31843 | 33 | — | 0460-statistics-1.js |
| importFailText | 31876 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31890 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31905 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31981 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32005 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32011 | 2 | — | 0460-statistics-1.js |
| noteWord | 32015 | 1 | — | 0460-statistics-1.js |
| noteUses | 32017 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32031 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32721 | 9 | — | 0470-statistics-2.js |
| DISTS | 32731 | 7 | — | 0470-statistics-2.js |
| distCheck | 32740 | 7 | — | 0470-statistics-2.js |
| distPdf | 32748 | 14 | — | 0470-statistics-2.js |
| distMoments | 32783 | 7 | — | 0470-statistics-2.js |
| distRange | 32790 | 8 | — | 0470-statistics-2.js |
| distExpr | 32804 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32819 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32839 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32882 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32910 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32926 | 8 | — | 0470-statistics-2.js |
| tickNum | 32934 | 1 | — | 0470-statistics-2.js |
| binStep | 32938 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32949 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32951 | 1 | — | 0470-statistics-2.js |
| statsNow | 32957 | 1 | — | 0470-statistics-2.js |
| statsWith | 32964 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32976 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32999 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33013 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33767 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33773 | 5 | — | 0470-statistics-2.js |
| unitKind | 33791 | 1 | — | 0470-statistics-2.js |
| convUnits | 33794 | 1 | — | 0470-statistics-2.js |
| unitShort | 33796 | 1 | — | 0470-statistics-2.js |
| unitName | 33798 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33800 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33801 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33803 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33805 | 4 | — | 0470-statistics-2.js |
| plainText | 33815 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33817 | 6 | — | 0470-statistics-2.js |
| currencySign | 33824 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33831 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33837 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33839 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33842 | 1 | — | 0470-statistics-2.js |
| unitParts | 33844 | 13 | — | 0470-statistics-2.js |
| unitWords | 33858 | 1 | — | 0470-statistics-2.js |
| unitFind | 33860 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33882 | 33 | — | 0470-statistics-2.js |
| openConverter | 33917 | 5 | — | 0470-statistics-2.js |
| convertPane | 33929 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33936 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34398 | 6 | — | 0480-tools-1.js |
| toolTexts | 34409 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34422 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34431 | 4 | — | 0480-tools-1.js |
| toolMoment | 34440 | 1 | — | 0480-tools-1.js |
| toolCopy | 34441 | 1 | — | 0480-tools-1.js |
| toolKeep | 34442 | 1 | — | 0480-tools-1.js |
| toolMemo | 34444 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34445 | 1 | — | 0480-tools-1.js |
| itApi | 34446 | 8 | — | 0480-tools-1.js |
| loadCAD | 34455 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34461 | 4 | — | 0480-tools-1.js |
| cadApi | 34465 | 12 | — | 0480-tools-1.js |
| openCAD | 34477 | 4 | — | 0480-tools-1.js |
| pickCad | 34483 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34508 | 8 | — | 0480-tools-1.js |
| cadArrived | 34516 | 26 | — | 0480-tools-1.js |
| loadAR | 34543 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34546 | 4 | — | 0480-tools-1.js |
| arApi | 34552 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34559 | 3 | — | 0480-tools-1.js |
| loadTech | 34565 | 4 | — | 0480-tools-1.js |
| jsonOf | 34569 | 1 | — | 0480-tools-1.js |
| techApi | 34570 | 23 | — | 0480-tools-1.js |
| openTech | 34593 | 3 | — | 0480-tools-1.js |
| openToolLine | 34597 | 1 | — | 0480-tools-1.js |
| itKindOf | 34602 | 17 | — | 0480-tools-1.js |
| itWork | 34619 | 4 | — | 0480-tools-1.js |
| itPreview | 34624 | 8 | — | 0480-tools-1.js |
| itCommit | 34633 | 13 | — | 0480-tools-1.js |
| updateItBand | 34649 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34665 | 3 | — | 0480-tools-1.js |
| useTool | 34668 | 11 | — | 0480-tools-1.js |
| toolRow | 34679 | 5 | — | 0480-tools-1.js |
| openTools | 34684 | 58 | — | 0480-tools-1.js |
| PH_CATS | 34751 | 2 | — | 0480-tools-1.js |
| PV | 34754 | 23 | — | 0480-tools-1.js |
| PHYS | 34779 | 146 | — | 0480-tools-1.js |
| typedSig | 34927 | 8 | — | 0480-tools-1.js |
| sigRound | 34939 | 17 | — | 0480-tools-1.js |
| unitShow | 34957 | 1 | — | 0480-tools-1.js |
| supNum | 34958 | 1 | — | 0480-tools-1.js |
| unitDim | 34961 | 8 | — | 0480-tools-1.js |
| closedExpr | 34972 | 1 | — | 0480-tools-1.js |
| physValue | 34973 | 16 | — | 0480-tools-1.js |
| physParse | 34990 | 6 | — | 0480-tools-1.js |
| physAsk | 35009 | 1 | — | 0480-tools-1.js |
| physGate | 35011 | 21 | — | 0480-tools-1.js |
| physSolve | 35032 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35084 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35281 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35282 | 1 | — | 0480-tools-1.js |
| prRng | 35285 | 5 | — | 0480-tools-1.js |
| prGcd | 35290 | 1 | — | 0480-tools-1.js |
| prQ | 35291 | 1 | — | 0480-tools-1.js |
| prQtext | 35292 | 1 | — | 0480-tools-1.js |
| prPoly | 35295 | 9 | — | 0480-tools-1.js |
| prMake | 35305 | 75 | — | 0480-tools-1.js |
| prSteps | 35381 | 1 | — | 0480-tools-1.js |
| prAsk | 35382 | 6 | — | 0480-tools-1.js |
| prAnswer | 35389 | 8 | — | 0480-tools-1.js |
| prParts | 35398 | 7 | — | 0480-tools-1.js |
| prJudge | 35406 | 23 | — | 0480-tools-1.js |
| prHint | 35430 | 11 | — | 0480-tools-1.js |
| prRedo | 35441 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35442 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35443 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35447 | 2 | — | 0480-tools-1.js |
| prIsIT | 35449 | 1 | — | 0480-tools-1.js |
| prSub | 35450 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35451 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35452 | 76 | — | 0480-tools-1.js |
| prAskIT | 35528 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35554 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35566 | 18 | — | 0480-tools-1.js |
| prHintIT | 35585 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35613 | 32 | — | 0480-tools-1.js |
| itGoName | 35761 | 6 | — | 0490-tools-2.js |
| itGo | 35767 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35772 | 23 | — | 0490-tools-2.js |
| openITIndex | 35795 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35809 | 13 | — | 0490-tools-2.js |
| prPrint | 35822 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35832 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35942 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36026 | 1 | — | 0490-tools-2.js |
| cardOf | 36035 | 1 | — | 0490-tools-2.js |
| levelName | 36036 | 1 | — | 0490-tools-2.js |
| openLearn | 36037 | 31 | — | 0490-tools-2.js |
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
| fitEntry | 37089 | 27 | — | 0520-settings.js |
| fieldInSight | 37118 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37128 | 10 | — | 0520-settings.js |
| precisionOther | 37139 | 6 | — | 0520-settings.js |
| cycle | 37145 | 7 | — | 0520-settings.js |
| quickNow | 37156 | 1 | — | 0520-settings.js |
| quickSheet | 37157 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37179 | 6 | — | 0520-settings.js |
| saveSettings | 37190 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37208 | 5 | — | 0530-about.js |
| shareApp | 37214 | 6 | — | 0530-about.js |
| sendFeedback | 37222 | 9 | — | 0530-about.js |
| openAbout | 37231 | 53 | — | 0530-about.js |
| loadLicenses | 37285 | 10 | — | 0530-about.js |
| openLicenses | 37295 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37324 | 1 | — | 0540-pro.js |
| proPrompt | 37330 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37367 | 5 | — | 0540-pro.js |
| openTerms | 37375 | 1 | — | 0540-pro.js |
| cautionLine | 37381 | 4 | — | 0540-pro.js |
| joinSentences | 37386 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37391 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37403 | 1 | — | 0540-pro.js |
| PRO_LINE | 37405 | 24 | — | 0540-pro.js |
| PRO_INFO | 37430 | 32 | — | 0540-pro.js |
| proFeatures | 37466 | 7 | — | 0540-pro.js |
| proIco | 37496 | 6 | — | 0540-pro.js |
| freeFeatures | 37503 | 6 | — | 0540-pro.js |
| openPro | 37509 | 7 | — | 0540-pro.js |
| proStrip | 37520 | 18 | — | 0540-pro.js |
| fillPro | 37538 | 78 | — | 0540-pro.js |
| buyPro | 37616 | 4 | — | 0540-pro.js |
| restorePro | 37620 | 5 | — | 0540-pro.js |
| proChanged | 37626 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37642 | 30 | — | 0550-export.js |
| plainNumber | 37677 | 4 | — | 0550-export.js |
| clearHistImport | 37689 | 4 | histImport | 0550-export.js |
| importHistory | 37693 | 6 | histImport | 0550-export.js |
| csvContext | 37714 | 6 | — | 0550-export.js |
| readContext | 37720 | 13 | — | 0550-export.js |
| mapSnapshot | 37733 | 1 | — | 0550-export.js |
| fitFormOk | 37738 | 1 | — | 0550-export.js |
| histArith | 37739 | 1 | — | 0550-export.js |
| histValueOk | 37740 | 1 | — | 0550-export.js |
| saysExact | 37743 | 1 | — | 0550-export.js |
| keptValueOk | 37744 | 1 | — | 0550-export.js |
| histDec | 37752 | 1 | — | 0550-export.js |
| histKindCell | 37760 | 1 | — | 0550-export.js |
| histValueCell | 37768 | 1 | — | 0550-export.js |
| histSolFits | 37771 | 9 | — | 0550-export.js |
| histValueFits | 37783 | 21 | — | 0550-export.js |
| histToolFromFile | 37808 | 15 | — | 0550-export.js |
| exprForm | 37827 | 1 | — | 0550-export.js |
| histKeyExpr | 37828 | 1 | — | 0550-export.js |
| histFromComma | 37830 | 7 | — | 0550-export.js |
| histFromFile | 37841 | 6 | — | 0550-export.js |
| histExprFromFile | 37850 | 4 | — | 0550-export.js |
| histMinute | 37856 | 1 | — | 0550-export.js |
| histFileSame | 37869 | 23 | — | 0550-export.js |
| histAnswerKey | 37895 | 6 | — | 0550-export.js |
| histSameLine | 37904 | 2 | — | 0550-export.js |
| renumberRead | 37910 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37925 | 6 | — | 0550-export.js |
| parseHistoryFile | 37932 | 98 | — | 0550-export.js |
| histCsvKey | 38055 | 1 | — | 0550-export.js |
| readHistoryFile | 38064 | 85 | histPinned | 0550-export.js |
| historyFileText | 38153 | 1 | — | 0550-export.js |
| exportHistory | 38156 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38180 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38185 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38193 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38203 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38209 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38218 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38236 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38266 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38289 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38301 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38312 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38350 | 7 | — | 0570-back-pause.js |
| resetKeys | 38361 | 5 | — | 0570-back-pause.js |
| resetSheet | 38366 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38391 | 12 | — | 0570-back-pause.js |
| undoReady | 38405 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38409 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38411 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38414 | 7 | — | 0570-back-pause.js |
| resetAll | 38421 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38451 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38460 | 23 | — | 0570-back-pause.js |
| defsOf | 38483 | 1 | — | 0570-back-pause.js |
| namesGone | 38485 | 10 | — | 0570-back-pause.js |
| putBackLater | 38498 | 7 | — | 0570-back-pause.js |
| lostSheet | 38507 | 10 | — | 0570-back-pause.js |
| resetUndo | 38517 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38578 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38587 | 4 | — | 0570-back-pause.js |
| plainObj | 38591 | 1 | — | 0570-back-pause.js |
| keptInner | 38593 | 1 | — | 0570-back-pause.js |
| nameOk | 38595 | 1 | — | 0570-back-pause.js |
| textOk | 38596 | 1 | — | 0570-back-pause.js |
| defVarOk | 38597 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38598 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38601 | 2 | — | 0570-back-pause.js |
| backupValue | 38604 | 57 | — | 0570-back-pause.js |
| backupCheck | 38664 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38713 | 4 | — | 0570-back-pause.js |
| utf8Size | 38738 | 10 | — | 0570-back-pause.js |
| megabytes | 38748 | 1 | — | 0570-back-pause.js |
| groupedInt | 38749 | 1 | — | 0570-back-pause.js |
| backupOver | 38751 | 35 | — | 0570-back-pause.js |
| backupData | 38787 | 24 | — | 0570-back-pause.js |
| backupExport | 38811 | 31 | — | 0570-back-pause.js |
| backupSaved | 38843 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38857 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38875 | 13 | — | 0570-back-pause.js |
| backupArrived | 38889 | 7 | — | 0570-back-pause.js |
| backupSheet | 38897 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38927 | 1 | — | 0570-back-pause.js |
| defineEach | 38929 | 13 | — | 0570-back-pause.js |
| backupApply | 38942 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38993 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38994 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39027 | 3 | — | 0580-boot.js |
| activeSkin | 39030 | 1 | — | 0580-boot.js |
| skinFace | 39032 | 6 | — | 0580-boot.js |
| openSettingAt | 39039 | 8 | — | 0580-boot.js |
| openThemes | 39048 | 5 | — | 0580-boot.js |
| closeSkinTip | 39058 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39059 | 21 | skinTip | 0580-boot.js |
| tellBars | 39083 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39093 | 7 | — | 0580-boot.js |
| addKeyHint | 39101 | 4 | — | 0580-boot.js |
| syncKeyHints | 39105 | 6 | — | 0580-boot.js |
| fitKeyHints | 39113 | 13 | — | 0580-boot.js |
| applyTheme | 39127 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39158 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39183 | 19 | — | 0580-boot.js |
| chooseLanguage | 39205 | 5 | — | 0580-boot.js |
| langAutoLabel | 39211 | 5 | — | 0580-boot.js |
| langAutoNote | 39216 | 1 | — | 0580-boot.js |
| setLanguage | 39217 | 25 | — | 0580-boot.js |
| laterScript | 39270 | 19 | — | 0580-boot.js |
| holdTaps | 39290 | 14 | — | 0580-boot.js |
| readKatex | 39305 | 13 | — | 0580-boot.js |
| afterStart | 39319 | 1 | — | 0580-boot.js |
| boot | 39320 | 33 | — | 0580-boot.js |
| startEngine | 39353 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39398 | 8 | — | 0580-boot.js |
